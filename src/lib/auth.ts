// src/lib/auth.ts
import { User } from '@/types/user';

const API_BASE_URL = 'http://localhost:4000/api/users'; // ✅ FIXED: correct endpoint

// Authentication functions
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('authToken');
}

export function getCurrentUser(): User | null {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

export function setCurrentUser(user: User): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('currentUser', JSON.stringify(user));
}

export function setAuthToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('authToken', token);
}

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('authToken');
}

export function logoutUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
}

export async function updateUserProfile(updatedUserData: Partial<User>): Promise<User> {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`${API_BASE_URL}/${updatedUserData.id}`, { // ✅ now hits /api/users/:id
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(updatedUserData),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Failed to update profile: ${response.status} ${response.statusText} - ${errText}`);
    }

    const data = await response.json();

    // Update localStorage with new user data
    if (typeof window !== 'undefined') {
      const currentUser = getCurrentUser();
      if (currentUser && currentUser.id === updatedUserData.id) {
        const updatedUser = { ...currentUser, ...updatedUserData };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      }
    }

    return data.user;
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
}
// src/lib/auth.ts
export async function deleteUserAccount(userId: number): Promise<void> {
  try {
    const token = getAuthToken();
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await fetch(`http://localhost:4000/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Failed to delete account: ${response.status} ${response.statusText} - ${errText}`);
    }

    // Clear local storage after successful delete
    logoutUser();
  } catch (error) {
    console.error('Error deleting user account:', error);
    throw error;
  }
}


export type { User };
