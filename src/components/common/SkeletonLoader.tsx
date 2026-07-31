import React from 'react';

export const SkeletonBox: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse bg-slate-200/80 rounded-md ${className}`} />
);

export const SkeletonTableRow: React.FC = () => (
  <tr className="border-b border-[#E5E7EB]">
    <td className="px-6 py-4">
      <SkeletonBox className="h-4 w-20" />
    </td>
    <td className="px-6 py-4">
      <SkeletonBox className="h-4 w-48 mb-1.5" />
      <SkeletonBox className="h-3 w-32" />
    </td>
    <td className="px-6 py-4">
      <SkeletonBox className="h-5 w-24 rounded-full" />
    </td>
    <td className="px-6 py-4">
      <SkeletonBox className="h-5 w-16 rounded-md" />
    </td>
    <td className="px-6 py-4">
      <SkeletonBox className="h-4 w-28" />
    </td>
    <td className="px-6 py-4">
      <SkeletonBox className="h-4 w-20" />
    </td>
  </tr>
);

export const SkeletonCard: React.FC = () => (
  <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-3">
    <div className="flex items-center justify-between">
      <SkeletonBox className="h-4 w-24" />
      <SkeletonBox className="h-5 w-16 rounded-md" />
    </div>
    <SkeletonBox className="h-5 w-3/4" />
    <SkeletonBox className="h-4 w-full" />
    <SkeletonBox className="h-4 w-2/3" />
    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
      <div className="flex items-center gap-2">
        <SkeletonBox className="w-6 h-6 rounded-full" />
        <SkeletonBox className="h-3 w-20" />
      </div>
      <SkeletonBox className="h-3 w-16" />
    </div>
  </div>
);
