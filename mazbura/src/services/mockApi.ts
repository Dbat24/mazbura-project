// Mock API Service for Development
// This provides simulated API responses for testing without a backend

interface MockUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface MockAuthResponse {
  token: string;
  user: MockUser;
}

// Simulated database of users
const mockUsers: Map<string, { password: string; user: MockUser }> = new Map();

// Initialize with a test user
mockUsers.set('test@example.com', {
  password: 'Test@1234',
  user: {
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
  },
});

function generateMockToken(): string {
  return `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export const mockAuthService = {
  // Simulate signup delay
  async signup(data: {
    email: string;
    password: string;
    name: string;
  }): Promise<MockAuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if user already exists
    if (mockUsers.has(data.email)) {
      throw {
        response: {
          status: 400,
          data: { message: 'User already exists with this email' },
        },
      };
    }

    // Create new user
    const newUser: MockUser = {
      id: `user_${Date.now()}`,
      name: data.name,
      email: data.email,
    };

    // Store user
    mockUsers.set(data.email, {
      password: data.password,
      user: newUser,
    });

    return {
      token: generateMockToken(),
      user: newUser,
    };
  },

  async login(data: {
    email: string;
    password: string;
  }): Promise<MockAuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const userData = mockUsers.get(data.email);

    if (!userData) {
      throw {
        response: {
          status: 401,
          data: { message: 'Invalid email or password' },
        },
      };
    }

    if (userData.password !== data.password) {
      throw {
        response: {
          status: 401,
          data: { message: 'Invalid email or password' },
        },
      };
    }

    return {
      token: generateMockToken(),
      user: userData.user,
    };
  },

  async googleLogin(): Promise<MockAuthResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const mockGoogleUser: MockUser = {
      id: `google_${Date.now()}`,
      name: 'Google User',
      email: `google_${Date.now()}@example.com`,
    };

    // Store the user
    mockUsers.set(mockGoogleUser.email, {
      password: '', // Google users don't have passwords
      user: mockGoogleUser,
    });

    return {
      token: generateMockToken(),
      user: mockGoogleUser,
    };
  },

  async forgotPassword(data: { email: string }): Promise<{ success: boolean }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!mockUsers.has(data.email)) {
      // Don't reveal if email exists for security
      return { success: true };
    }

    return { success: true };
  },

  async resetPassword(data: {
    token: string;
    password: string;
  }): Promise<{ success: boolean }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // In a real app, verify the token
    return { success: true };
  },

  async verifyEmail(data: { token: string }): Promise<{ success: boolean }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    return { success: true };
  },

  async getProfile(): Promise<{ data: MockUser }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    // This would be called with auth token in real app
    const firstUser = mockUsers.values().next().value?.user;
    return { data: firstUser || { id: '1', name: 'User', email: 'user@example.com' } };
  },

  async updateProfile(data: Partial<MockUser>): Promise<{ data: MockUser }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const firstUser = mockUsers.values().next().value?.user;
    if (firstUser) {
      Object.assign(firstUser, data);
    }

    return { data: firstUser || data as MockUser };
  },

  async changePassword(data: {
    current_password: string;
    new_password: string;
  }): Promise<{ success: boolean }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    return { success: true };
  },

  async logout(): Promise<{ success: boolean }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    return { success: true };
  },

  async deleteAccount(): Promise<{ success: boolean }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return { success: true };
  },
};
