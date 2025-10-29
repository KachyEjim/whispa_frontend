/**
 * Loading Skeleton Components
 * Placeholder components for loading states
 */

import React from 'react';

export const SkeletonLine: React.FC<{ className?: string }> = ({
  className = '',
}) => <div className={`animate-pulse bg-gray-200 rounded ${className}`} />;

export const SkeletonCircle: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <div
    className="animate-pulse bg-gray-200 rounded-full"
    style={{ width: size, height: size }}
  />
);

export const SkeletonCard: React.FC = () => (
  <div className="bg-white rounded-button p-6 shadow-sm space-y-4">
    <div className="flex items-start gap-4">
      <SkeletonCircle size={48} />
      <div className="flex-1 space-y-2">
        <SkeletonLine className="h-5 w-3/4" />
        <SkeletonLine className="h-4 w-1/2" />
      </div>
    </div>
    <div className="space-y-2">
      <SkeletonLine className="h-4 w-full" />
      <SkeletonLine className="h-4 w-5/6" />
    </div>
  </div>
);

export const BoardCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-button p-6 shadow-sm space-y-4 animate-pulse">
    <div className="space-y-3">
      <SkeletonLine className="h-6 w-3/4" />
      <SkeletonLine className="h-4 w-full" />
      <SkeletonLine className="h-4 w-5/6" />
    </div>
    <div className="flex gap-3 pt-3 border-t border-gray-200">
      <SkeletonLine className="h-9 w-24" />
      <SkeletonLine className="h-9 w-24" />
      <SkeletonLine className="h-9 w-24" />
    </div>
  </div>
);

export const ReplyCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-button p-4 border border-gray-200 space-y-3 animate-pulse">
    <div className="flex items-start gap-3">
      <SkeletonCircle size={40} />
      <div className="flex-1 space-y-2">
        <SkeletonLine className="h-4 w-32" />
        <SkeletonLine className="h-3 w-24" />
      </div>
    </div>
    <div className="pl-13 space-y-2">
      <SkeletonLine className="h-4 w-full" />
      <SkeletonLine className="h-4 w-4/5" />
    </div>
  </div>
);

export const BoardPageSkeleton: React.FC = () => (
  <div className="space-y-8">
    <div className="bg-white rounded-button p-8 shadow-sm space-y-4 animate-pulse">
      <SkeletonLine className="h-8 w-3/4" />
      <SkeletonLine className="h-4 w-1/2" />
      <div className="pt-4 space-y-2">
        <SkeletonLine className="h-4 w-full" />
        <SkeletonLine className="h-4 w-5/6" />
      </div>
    </div>
    <div className="space-y-4">
      <ReplyCardSkeleton />
      <ReplyCardSkeleton />
      <ReplyCardSkeleton />
    </div>
  </div>
);
