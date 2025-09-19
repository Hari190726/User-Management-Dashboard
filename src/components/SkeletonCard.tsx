/**
 * Skeleton Loading Component
 * Displays animated placeholder while user data is loading
 */

import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
      {/* Header with avatar and status */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div>
            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-40"></div>
          </div>
        </div>
        <div className="w-12 h-6 bg-gray-200 rounded-full"></div>
      </div>

      {/* Role badge */}
      <div className="mb-4">
        <div className="h-6 bg-gray-200 rounded-full w-20"></div>
      </div>

      {/* Status indicator */}
      <div className="mb-6">
        <div className="h-4 bg-gray-200 rounded w-16"></div>
      </div>

      {/* Action buttons */}
      <div className="flex space-x-2">
        <div className="h-8 bg-gray-200 rounded w-16"></div>
        <div className="h-8 bg-gray-200 rounded w-16"></div>
      </div>
    </div>
  );
};

/**
 * Grid of skeleton cards for loading state
 */
export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }, (_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};