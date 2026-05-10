import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ChallengesStackParamList} from '../types';
import {TourneyScreen, ChallengeDetailScreen} from '../screens/tabs';
import {COLORS, FONT_SIZES} from '../constants';

const Stack = createNativeStackNavigator<ChallengesStackParamList>();

export const ChallengesNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.black,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: {
          fontSize: FONT_SIZES.md,
          fontWeight: '600',
        },
        headerBackTitleVisible: false,
        headerShadowVisible: false,
      }}>
      <Stack.Screen
        name="ChallengesList"
        component={TourneyScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ChallengeDetail"
        component={ChallengeDetailScreen}
        options={{
          title: 'Challenge - Register',
        }}
      />
    </Stack.Navigator>
  );
};
