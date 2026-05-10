import { LinkingOptions } from '@react-navigation/native';
import { DEEP_LINK_PREFIXES, DEEP_LINK_SCHEME } from '../constants';
import { RootStackParamList } from '../types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: DEEP_LINK_PREFIXES,
  config: {
    screens: {
      Auth: {
        path: 'auth',
        screens: {
          Login: 'login',
          Register: 'register',
        },
      },
      Main: {
        path: 'app',
        screens: {
          Tourney: 'tourney',
          Rankings: 'rankings',
          Wallet: 'wallet',
          Profile: 'profile',
        },
      },
    },
  },
};

// Deep link examples:
// prxyapp://auth/login
// prxyapp://auth/register
// prxyapp://app/tourney
// prxyapp://app/rankings
// prxyapp://app/wallet
// prxyapp://app/profile
