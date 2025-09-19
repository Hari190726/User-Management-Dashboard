/**
 * User Card Component
 * Displays individual user information with interactive controls
 */

import React, { useState, useCallback } from 'react';
import { Edit3, Trash2, Shield, Eye, Crown } from 'lucide-react';
import { UserCardProps } from '../types/user';

const ROLE_ICONS = {
  Administrator: Crown,
  Moderator: Shield,
  Editor: Edit3,
  Viewer: Eye,
};

const ROLE_COLORS = {
  Administrator: 'bg-purple-100 text-purple-800 border-purple-200',
  Moderator: 'bg-blue-100 text-blue-800 border-blue-200',
  Editor: 'bg-green-100 text-green-800 border-green-200',
  Viewer: 'bg-gray-100 text-gray-800 border-gray-200',
};

export const UserCard: React.FC<UserCardProps> = React.memo(({
  user,
  onEdit,
  onDelete,
  onStatusToggle,
  isLoading = false,
}) => {
  const [isToggling, setIsToggling] = useState(false);

  const RoleIcon = ROLE_ICONS[user.role];
  const roleColorClass = ROLE_COLORS[user.role];

  /**
   * Handles status toggle with optimistic UI updates
   */
  const handleStatusToggle = useCallback(async () => {
    if (isToggling) return;
    
    setIsToggling(true);
    try {
      const newStatus = user.status === 'Active' ? 'Inactive' : 'Active';
      await onStatusToggle(user.id, newStatus);
    } finally {
      setIsToggling(false);
    }
  }, [user.id, user.status, onStatusToggle, isToggling]);

  /**
   * Handles edit button click
   */
  const handleEdit = useCallback(() => {
    onEdit(user);
  }, [user, onEdit]);

  /**
   * Handles delete button click
   */
  const handleDelete = useCallback(() => {
    onDelete(user.id);
  }, [user.id, onDelete]);

  /**
   * Generate initials for avatar
   */
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 transition-all duration-200">
      {/* Header with Avatar and Status Toggle */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <div 
            className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm"
            aria-label={`Avatar for ${user.name}`}
          >
            {getInitials(user.name)}
          </div>
          
          {/* User Info */}
          <div>
            <h3 className="font-semibold text-gray-900 text-lg leading-tight">
              {user.name}
            </h3>
            <p className="text-gray-600 text-sm">
              {user.email}
            </p>
          </div>
        </div>

        {/* Status Toggle */}
        <div className="flex items-center">
          <button
            onClick={handleStatusToggle}
            disabled={isToggling || isLoading}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
              user.status === 'Active' 
                ? 'bg-green-600' 
                : 'bg-gray-200'
            }`}
            role="switch"
            aria-checked={user.status === 'Active'}
            aria-label={`Toggle ${user.name}'s status`}
          >
            <span 
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                user.status === 'Active' 
                  ? 'translate-x-5' 
                  : 'translate-x-0'
              }`}
            />
            {isToggling && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Role Badge */}
      <div className="mb-4">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${roleColorClass}`}>
          <RoleIcon className="w-3 h-3 mr-1" />
          {user.role}
        </span>
      </div>

      {/* Status Indicator */}
      <div className="mb-6">
        <div className="flex items-center">
          <div 
            className={`w-2 h-2 rounded-full mr-2 ${
              user.status === 'Active' 
                ? 'bg-green-500' 
                : 'bg-red-500'
            }`}
          />
          <span 
            className={`text-sm font-medium ${
              user.status === 'Active' 
                ? 'text-green-700' 
                : 'text-red-700'
            }`}
          >
            {user.status}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={handleEdit}
          disabled={isLoading}
          className="flex-1 inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          aria-label={`Edit ${user.name}`}
        >
          <Edit3 className="w-4 h-4 mr-1" />
          Edit
        </button>
        
        <button
          onClick={handleDelete}
          disabled={isLoading}
          className="flex-1 inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 hover:border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          aria-label={`Delete ${user.name}`}
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Delete
        </button>
      </div>
    </div>
  );
});

UserCard.displayName = 'UserCard';