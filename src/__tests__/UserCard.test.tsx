/**
 * Unit Tests for UserCard Component
 * Tests critical user interactions and component behavior
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UserCard } from '../components/UserCard';
import { UserCardData } from '../types/user';

// Mock user data for testing
const mockUser: UserCardData = {
  id: 1,
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Administrator',
  status: 'Active',
};

// Mock functions
const mockOnEdit = vi.fn();
const mockOnDelete = vi.fn();
const mockOnStatusToggle = vi.fn();

describe('UserCard Component', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  it('renders user information correctly', () => {
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    // Check if user information is displayed
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john.doe@example.com')).toBeInTheDocument();
    expect(screen.getByText('Administrator')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('displays user initials in avatar', () => {
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const avatar = screen.getByLabelText('Avatar for John Doe');
    expect(avatar).toHaveTextContent('JD');
  });

  it('calls onEdit when edit button is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const editButton = screen.getByLabelText('Edit John Doe');
    await user.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockUser);
    expect(mockOnEdit).toHaveBeenCalledTimes(1);
  });

  it('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const deleteButton = screen.getByLabelText('Delete John Doe');
    await user.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(mockUser.id);
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
  });

  it('toggles status when status toggle is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const statusToggle = screen.getByLabelText("Toggle John Doe's status");
    await user.click(statusToggle);

    expect(mockOnStatusToggle).toHaveBeenCalledWith(mockUser.id, 'Inactive');
    expect(mockOnStatusToggle).toHaveBeenCalledTimes(1);
  });

  it('shows correct status styling for active user', () => {
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const statusToggle = screen.getByRole('switch');
    expect(statusToggle).toHaveAttribute('aria-checked', 'true');
    expect(statusToggle).toHaveClass('bg-green-600');
  });

  it('shows correct status styling for inactive user', () => {
    const inactiveUser = { ...mockUser, status: 'Inactive' as const };
    
    render(
      <UserCard
        user={inactiveUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const statusToggle = screen.getByRole('switch');
    expect(statusToggle).toHaveAttribute('aria-checked', 'false');
    expect(statusToggle).toHaveClass('bg-gray-200');
  });

  it('displays different role styles correctly', () => {
    const moderatorUser = { ...mockUser, role: 'Moderator' as const };
    
    render(
      <UserCard
        user={moderatorUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const roleBadge = screen.getByText('Moderator');
    expect(roleBadge).toHaveClass('bg-blue-100', 'text-blue-800');
  });

  it('disables buttons when loading', () => {
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
        isLoading={true}
      />
    );

    const editButton = screen.getByLabelText('Edit John Doe');
    const deleteButton = screen.getByLabelText('Delete John Doe');
    const statusToggle = screen.getByLabelText("Toggle John Doe's status");

    expect(editButton).toBeDisabled();
    expect(deleteButton).toBeDisabled();
    expect(statusToggle).toBeDisabled();
  });

  it('prevents multiple status toggle clicks', async () => {
    const user = userEvent.setup();
    
    // Mock a slow status toggle function
    mockOnStatusToggle.mockImplementation(() => 
      new Promise(resolve => setTimeout(resolve, 1000))
    );

    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    const statusToggle = screen.getByLabelText("Toggle John Doe's status");
    
    // Click multiple times quickly
    await user.click(statusToggle);
    await user.click(statusToggle);
    await user.click(statusToggle);

    // Should only be called once
    expect(mockOnStatusToggle).toHaveBeenCalledTimes(1);
  });

  it('has proper accessibility attributes', () => {
    render(
      <UserCard
        user={mockUser}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
        onStatusToggle={mockOnStatusToggle}
      />
    );

    // Check ARIA labels
    expect(screen.getByLabelText('Avatar for John Doe')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit John Doe')).toBeInTheDocument();
    expect(screen.getByLabelText('Delete John Doe')).toBeInTheDocument();
    expect(screen.getByLabelText("Toggle John Doe's status")).toBeInTheDocument();

    // Check role attribute for switch
    const statusToggle = screen.getByRole('switch');
    expect(statusToggle).toBeInTheDocument();
  });
});