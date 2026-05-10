// User and Authentication Types
export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  phoneNumber: string;
  code: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  username: string;
  firstName: string;
  lastName: string;
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  OTP: {phoneNumber: string; fromRegistration?: boolean};
  Onboarding: {phoneNumber: string};
};

export interface Challenge {
  id: string;
  title: string;
  amount: string;
  challengeName: string;
  golfCourse: string;
  entryFee: string;
  cashPrize: string;
  sponsor: string;
  backgroundColor: string;
  status: 'available' | 'registered' | 'completed';
}

export type MainTabParamList = {
  Profile: undefined;
  Challenges: undefined;
  Rankings: undefined;
  Wallet: undefined;
};

export type ChallengesStackParamList = {
  ChallengesList: undefined;
  ChallengeDetail: {challenge: Challenge};
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  AccountSettings: undefined;
  Notifications: undefined;
  Support: undefined;
  ContestShot: undefined;
  FeatureRequest: undefined;
  ReportBug: undefined;
  DropLine: undefined;
  FAQs: undefined;
  Terms: undefined;
  Privacy: undefined;
  GameRules: undefined;
};

// Deep Linking Types
export interface DeepLinkConfig {
  scheme: string;
  prefixes: string[];
}
