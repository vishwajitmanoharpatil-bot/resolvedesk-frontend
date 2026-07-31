import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3001;

  app.use(express.json());

  // Initialize Gemini AI Client safely
  let aiClient: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (err) {
      console.warn("Gemini client initialization warning:", err);
    }
  }

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "ResolveDesk AI API", timestamp: new Date().toISOString() });
  });

  // AI Draft Response endpoint
  app.post("/api/ai/generate-draft", async (req, res) => {
    const { ticketTitle, ticketDescription, category, priority, customerName, tone = "Professional" } = req.body;

    if (!ticketTitle || !ticketDescription) {
      return res.status(400).json({ error: "Ticket title and description are required." });
    }

    try {
      if (aiClient && process.env.GEMINI_API_KEY) {
        const prompt = `You are an expert customer support agent at ResolveDesk AI.
Generate a high-quality, empathetic, and actionable response for a support ticket with the following details:
- Customer Name: ${customerName || "Valued Customer"}
- Category: ${category || "General Inquiry"}
- Priority: ${priority || "Medium"}
- Selected Tone: ${tone}
- Ticket Title: ${ticketTitle}
- Ticket Description: ${ticketDescription}

Requirements for response:
1. Address the customer politely by name.
2. Acknowledge their specific issue clearly and show empathy.
3. Provide step-by-step resolution, troubleshooting steps, or next actions.
4. Keep paragraphs concise and easy to read.
5. End with a supportive closing offering further help if needed.

Provide ONLY the response body without meta commentary.`;

        const response = await aiClient.models.generateContent({
          model: "gemini-3.6-flash",
          contents: prompt,
        });

        const draftText = response.text || "Thank you for contacting support. We are looking into your issue.";
        return res.json({
          draft: draftText,
          tone,
          confidenceScore: 98,
          detectedSentiment: priority === "Urgent" || priority === "High" ? "Frustrated / Urgent" : "Inquisitive",
          knowledgeBaseArticles: [
            `KB-${category ? category.toUpperCase().slice(0, 3) : "GEN"}-101: Troubleshooting ${ticketTitle.slice(0, 20)}`,
            `KB-SUP-204: Standard Operating Procedure for ${category || "General"} Issues`
          ],
          generatedAt: new Date().toISOString(),
          isRealAi: true
        });
      }
    } catch (aiError) {
      console.error("Error generating Gemini draft response:", aiError);
      // Fallback gracefully
    }

    // Fallback intelligent draft response if AI key isn't provided or fails
    const greeting = customerName ? `Hi ${customerName},` : "Hello,";
    let resolutionSteps = "";

    switch ((category || "").toLowerCase()) {
      case "billing":
        resolutionSteps = `I have reviewed your billing history regarding "${ticketTitle}". Our accounting team has flagged this for a quick review. You can also view your updated invoice under Settings > Billing in your account dashboard. If a refund or adjustment is due, it will process within 2-3 business days.`;
        break;
      case "technical":
      case "bug":
        resolutionSteps = `Thank you for bringing this technical issue to our attention. Our engineering team has logged this report under ID #${Math.floor(Math.random() * 90000 + 10000)}. Please try clearing your browser cache or performing a hard refresh (Cmd+Shift+R or Ctrl+F5). If the issue persists, let us know your current browser version and operating system.`;
        break;
      case "account":
        resolutionSteps = `I can help restore your account access right away. To verify ownership, please ensure you are logging in from the primary email associated with your account. If you need a password reset link, you can trigger one directly from the login page or I can dispatch a secure one-time magic link to your email.`;
        break;
      default:
        resolutionSteps = `Thank you for contacting ResolveDesk Support regarding "${ticketTitle}". I have analyzed your request and prioritized it as ${priority || "Normal"}. Our dedicated support team is actively reviewing the details you provided.`;
    }

    const fallbackDraft = `${greeting}\n\n${resolutionSteps}\n\nPlease let us know if you have any additional questions or details to add. We're here to ensure your experience is smooth and hassle-free.\n\nBest regards,\nCustomer Support Team\nResolveDesk AI`;

    return res.json({
      draft: fallbackDraft,
      tone,
      confidenceScore: 92,
      detectedSentiment: priority === "Urgent" ? "Urgent / High Priority" : "Neutral",
      knowledgeBaseArticles: [
        `KB-GEN-101: Quick Resolution Guide for ${category || "General"} Enquiries`,
        "KB-SUP-204: Account Management & System Guidelines"
      ],
      generatedAt: new Date().toISOString(),
      isRealAi: false
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
  console.log(`ResolveDesk AI Server running on http://localhost:${PORT}`);
});
}

startServer();
