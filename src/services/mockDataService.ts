import {User, LoginCredentials, RegisterCredentials} from '../types';

// Mock user data for development
const MOCK_USER: User = {
  id: '1',
  email: 'demo@prxyapp.com',
  username: 'demouser',
  firstName: 'Demo',
  lastName: 'User',
  createdAt: new Date(),
};

// Simulated delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class MockDataService {
  async login(credentials: LoginCredentials): Promise<User> {
    await delay(1000);

    // Simple mock validation - accepts any phone number with code '000000'
    if (credentials.code === '000000') {
      return MOCK_USER;
    }

    throw new Error('Invalid verification code');
  }

  async register(credentials: RegisterCredentials): Promise<User> {
    await delay(1000);

    // Mock registration - always succeeds
    return {
      id: Date.now().toString(),
      email: credentials.email,
      username: credentials.username,
      firstName: credentials.firstName,
      lastName: credentials.lastName,
      createdAt: new Date(),
    };
  }

  async logout(): Promise<void> {
    await delay(500);
  }

  async getCurrentUser(): Promise<User | null> {
    await delay(500);
    // Return null for now - implement token-based auth later
    return null;
  }
}

export default new MockDataService();
