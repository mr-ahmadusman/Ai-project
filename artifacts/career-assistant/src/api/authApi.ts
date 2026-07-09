import type { User } from '../context/AuthContext';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
}

export interface AuthResponse {
  user: User;
  token: string;
}

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  await delay(1000); // Simulate network latency

  // Dummy logic: if email contains 'admin', log in as admin, else as user
  const role: User['role'] = credentials.email.includes('admin') ? 'admin' : 'user';

  if (credentials.password === 'wrong') {
    throw new Error('Invalid credentials');
  }

  return {
    user: {
      id: '1',
      name: role === 'admin' ? 'Admin User' : 'Test User',
      email: credentials.email,
      role,
    },
    token: 'mock-jwt-token-12345',
  };
};

export const signup = async (data: SignupData): Promise<AuthResponse> => {
  await delay(1000);

  const role: User['role'] = data.role || 'user';

  return {
    user: {
      id: '2',
      name: data.name,
      email: data.email,
      role,
    },
    token: 'mock-jwt-token-67890',
  };
};

export const logout = async (): Promise<{ success: boolean }> => {
  await delay(500);
  return { success: true };
};

export const getCurrentUser = async (): Promise<User> => {
  await delay(500);
  // Return null or throw if no valid token in a real scenario
  return {
    id: '1',
    name: 'Test User',
    email: 'user@example.com',
    role: 'user',
  };
};
