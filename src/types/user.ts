/**
 * TypeScript interfaces for User Management Dashboard
 * Defines the structure of user data and component props
 */

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface UserCardData {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export type UserRole = 'Administrator' | 'Moderator' | 'Viewer' | 'Editor';
export type UserStatus = 'Active' | 'Inactive';

export interface UserCardProps {
  user: UserCardData;
  onEdit: (user: UserCardData) => void;
  onDelete: (userId: number) => void;
  onStatusToggle: (userId: number, newStatus: UserStatus) => void;
  isLoading?: boolean;
}

export interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDestructive?: boolean;
}

export interface EditUserModalProps {
  isOpen: boolean;
  user: UserCardData | null;
  onSave: (user: UserCardData) => void;
  onCancel: () => void;
}