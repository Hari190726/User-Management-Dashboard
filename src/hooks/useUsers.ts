/**
 * Custom Hook for User Management
 * Handles all user-related state management and API interactions
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { UserCardData, UserStatus } from '../types/user';
import { fetchUsers, updateUser, deleteUser } from '../services/userService';

export const useUsers = () => {
  const [users, setUsers] = useState<UserCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | UserStatus>('all');

  /**
   * Loads users from the API
   * Includes error handling and loading states
   */
  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await fetchUsers();
      setUsers(userData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Updates a user's status
   * Optimistically updates the UI before API call
   */
  const toggleUserStatus = useCallback(async (userId: number, newStatus: UserStatus) => {
    try {
      // Optimistic update
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? { ...user, status: newStatus } : user
        )
      );

      // Find the updated user
      const userToUpdate = users.find(user => user.id === userId);
      if (!userToUpdate) return;

      // Update on server
      await updateUser({ ...userToUpdate, status: newStatus });
    } catch (err) {
      // Revert on error
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId 
            ? { ...user, status: newStatus === 'Active' ? 'Inactive' : 'Active' } 
            : user
        )
      );
      setError('Failed to update user status');
    }
  }, [users]);

  /**
   * Updates user information
   * Handles edit operations with error recovery
   */
  const editUser = useCallback(async (updatedUser: UserCardData) => {
    try {
      // Optimistic update
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === updatedUser.id ? updatedUser : user
        )
      );

      // Update on server
      await updateUser(updatedUser);
    } catch (err) {
      // Revert on error - would need to store original user data
      setError('Failed to update user information');
      await loadUsers(); // Reload to ensure consistency
    }
  }, [loadUsers]);

  /**
   * Removes a user from the list
   * Includes confirmation and error handling
   */
  const removeUser = useCallback(async (userId: number) => {
    try {
      // Optimistic removal
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));

      // Delete on server
      await deleteUser(userId);
    } catch (err) {
      // Revert on error
      setUsers(users);
      setError('Failed to delete user');
    }
  }, [users]);

  /**
   * Filtered and searched users
   * Memoized for performance with large datasets
   */
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [users, searchTerm, statusFilter]);

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return {
    users: filteredUsers,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    toggleUserStatus,
    editUser,
    removeUser,
    refetch: loadUsers,
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'Active').length,
  };
};