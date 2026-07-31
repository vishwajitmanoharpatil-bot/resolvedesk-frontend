import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { User } from "../types";
import api from "../lib/axios";

interface AuthResult {
  success: boolean;
  message?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email?: string, password?: string) => Promise<AuthResult>;
  register: (
    name: string,
    email: string,
    password?: string
  ) => Promise<AuthResult>;
  logout: () => void;
  updateUser: (updatedFields: Partial<User>) => void;
  updateAiSettings: (
    settings: Partial<User["aiSettings"]>
  ) => void;
  updateNotificationPreferences: (
    prefs: Partial<User["notificationPreferences"]>
  ) => void;
}

const DEFAULT_USER: User = {
  id: "usr-9012",
  name: "Alex Rivers",
  email: "alex.rivers@resolvedesk.ai",
  avatar:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  role: "Senior Agent",
  jobTitle: "Customer Support Lead & AI Trainer",
  timezone: "UTC-05:00 (Eastern Time)",
  organization: "Acme SaaS Corp",

  aiSettings: {
    autoDraftEnabled: true,
    defaultTone: "Professional",
    autoEscalateUrgent: true,
    sentimentAnalysis: true,
  },

  notificationPreferences: {
    emailOnHighPriority: true,
    desktopNotifications: true,
    slaBreachAlerts: true,
    weeklyReports: false,
  },
};

/**
 * The backend currently returns only the database user fields.
 * These extra properties represent the backend response without
 * forcing the backend to return all frontend preference fields.
 */
type BackendUser = Omit<Partial<User>, "role"> & {
  _id?: string;
  role?: string;
  workspace?: {
    companyName?: string;
    slug?: string;
  } | null;
};

/**
 * Convert backend role names into frontend-friendly role names.
 */
const normalizeRole = (
  backendRole?: string
): User["role"] => {
  switch (backendRole) {
    case "ADMIN":
      return "Admin" as User["role"];

    case "AGENT":
      return "Support Agent" as User["role"];

    case "CUSTOMER":
      return "Customer" as User["role"];

    default:
      return (
        backendRole?.trim() || DEFAULT_USER.role
      ) as User["role"];
  }
};

/**
 * Merge the real backend user with safe frontend defaults.
 *
 * This prevents crashes when the backend does not return fields such as:
 * - aiSettings
 * - notificationPreferences
 * - timezone
 * - jobTitle
 * - avatar
 */
const normalizeUser = (
  backendUser?: BackendUser | null
): User => {
  const source = backendUser ?? {};

  const workspaceCompanyName =
    source.workspace &&
    typeof source.workspace === "object"
      ? source.workspace.companyName
      : undefined;

  return {
    ...DEFAULT_USER,
    ...source,

    id: String(
      source.id ??
        source._id ??
        DEFAULT_USER.id
    ),

    name: source.name ?? DEFAULT_USER.name,

    email: source.email ?? DEFAULT_USER.email,

    avatar:
      source.avatar ?? DEFAULT_USER.avatar,

    role: normalizeRole(source.role),

    jobTitle:
      source.jobTitle ?? DEFAULT_USER.jobTitle,

    timezone:
      source.timezone ?? DEFAULT_USER.timezone,

    organization:
      workspaceCompanyName ??
      source.organization ??
      DEFAULT_USER.organization,

    aiSettings: {
      ...DEFAULT_USER.aiSettings,
      ...(source.aiSettings ?? {}),
    },

    notificationPreferences: {
      ...DEFAULT_USER.notificationPreferences,
      ...(source.notificationPreferences ?? {}),
    },
  };
};

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "string") {
    return error;
  }

  if (error && typeof error === "object") {
    const response = (error as { response?: { data?: { message?: string; error?: string } } }).response;
    const message = response?.data?.message ?? response?.data?.error;

    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
};

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

export const AuthProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem(
      "resolvedesk_user"
    );

    // Do not restore the user when there is no authentication token.
    if (!token || !savedUser) {
      return null;
    }

    try {
      const parsedUser = JSON.parse(
        savedUser
      ) as BackendUser;

      // Normalize previously saved users as well.
      return normalizeUser(parsedUser);
    } catch (error) {
      console.error(
        "Failed to restore saved user:",
        error
      );

      localStorage.removeItem("token");
      localStorage.removeItem(
        "resolvedesk_user"
      );

      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(
        "resolvedesk_user",
        JSON.stringify(user)
      );
    } else {
      localStorage.removeItem(
        "resolvedesk_user"
      );
    }
  }, [user]);

  // LOGIN
  const login = async (
    email?: string,
    password?: string
  ): Promise<AuthResult> => {
    try {
      const response = await api.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      const {
        token,
        user: backendUser,
      } = response.data.data;

      if (!token || !backendUser) {
        throw new Error(
          "The login response is missing the token or user."
        );
      }

      const normalizedUser =
        normalizeUser(backendUser);

      localStorage.setItem("token", token);
      setUser(normalizedUser);

      return { success: true };
    } catch (error: unknown) {
      console.error("Login failed:", error);
      return {
        success: false,
        message: getErrorMessage(error),
      };
    }
  };

  // REGISTER
  const register = async (
    name: string,
    email: string,
    password?: string
  ): Promise<AuthResult> => {
    try {
      const response = await api.post(
        "/auth/register",
        {
          companyName: "Demo Company",
          name,
          email,
          password,
        }
      );

      const {
        token,
        user: backendUser,
      } = response.data.data;

      if (!token || !backendUser) {
        throw new Error(
          "The registration response is missing the token or user."
        );
      }

      const normalizedUser =
        normalizeUser(backendUser);

      localStorage.setItem("token", token);
      setUser(normalizedUser);

      return { success: true };
    } catch (error: unknown) {
      console.error(
        "Registration failed:",
        error
      );

      return {
        success: false,
        message: getErrorMessage(error),
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem(
      "resolvedesk_user"
    );

    setUser(null);
  };

  const updateUser = (
    updatedFields: Partial<User>
  ) => {
    setUser((previousUser) => {
      if (!previousUser) {
        return null;
      }

      return {
        ...previousUser,
        ...updatedFields,

        aiSettings: {
          ...DEFAULT_USER.aiSettings,
          ...previousUser.aiSettings,
          ...(updatedFields.aiSettings ?? {}),
        },

        notificationPreferences: {
          ...DEFAULT_USER.notificationPreferences,
          ...previousUser.notificationPreferences,
          ...(updatedFields.notificationPreferences ??
            {}),
        },
      };
    });
  };

  const updateAiSettings = (
    settings: Partial<User["aiSettings"]>
  ) => {
    setUser((previousUser) => {
      if (!previousUser) {
        return null;
      }

      return {
        ...previousUser,

        aiSettings: {
          ...DEFAULT_USER.aiSettings,
          ...previousUser.aiSettings,
          ...settings,
        },
      };
    });
  };

  const updateNotificationPreferences = (
    prefs: Partial<
      User["notificationPreferences"]
    >
  ) => {
    setUser((previousUser) => {
      if (!previousUser) {
        return null;
      }

      return {
        ...previousUser,

        notificationPreferences: {
          ...DEFAULT_USER.notificationPreferences,
          ...previousUser.notificationPreferences,
          ...prefs,
        },
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateUser,
        updateAiSettings,
        updateNotificationPreferences,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth =
  (): AuthContextType => {
    const context = useContext(AuthContext);

    if (!context) {
      throw new Error(
        "useAuth must be used within an AuthProvider"
      );
    }

    return context;
  };