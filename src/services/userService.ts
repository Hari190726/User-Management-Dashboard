/**
 * User Service - Handles all API calls related to user management
 * Provides functions for fetching, updating, and managing user data
 */

import { User, UserCardData, UserRole, UserStatus } from '../types/user';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Generates a random role for demo purposes
 * In a real application, this would come from the API
 */
const getRandomRole = (): UserRole => {
  const roles: UserRole[] = ['Administrator', 'Moderator', 'Viewer', 'Editor'];
  return roles[Math.floor(Math.random() * roles.length)];
};

/**
 * Generates a random status for demo purposes
 * In a real application, this would come from the API
 */
const getRandomStatus = (): UserStatus => {
  return Math.random() > 0.3 ? 'Active' : 'Inactive';
};

/**
 * Transforms API user data to our UserCardData format
 */
const transformUser = (apiUser: User): UserCardData => ({
  id: apiUser.id,
  name: apiUser.name,
  email: apiUser.email,
  role: getRandomRole(),
  status: getRandomStatus(),
});

/**
 * Fetches users from the JSONPlaceholder API
 * @returns Promise<UserCardData[]> Array of transformed user data
 * @throws Error if the API call fails
 */
export const fetchUsers = async (): Promise<UserCardData[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const users: User[] = await response.json();
    return users.map(transformUser);
  } catch (error) {
    console.error('Error fetching users:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    throw new Error(`Failed to fetch users: ${errorMessage}. Please check your internet connection and try again.`);
  }
};

/**
 * Simulates updating a user on the server
 * In a real application, this would make an actual API call
 */
export const updateUser = async (user: UserCardData): Promise<UserCardData> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real app, this would be:
  // const response = await fetch(`${API_BASE_URL}/users/${user.id}`, {
  //   method: 'PUT',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(user)
  // });
  // return await response.json();
  
  return user;
};

/**
 * Simulates deleting a user from the server
 * In a real application, this would make an actual API call
 */
export const deleteUser = async (userId: number): Promise<void> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 300));

  // Use userId for demonstration/logging purposes
  console.log(`Simulated delete for userId: ${userId}`);
  
  // In a real app, this would be:
  // await fetch(`${API_BASE_URL}/users/${userId}`, {
  //   method: 'DELETE'
  // });
};