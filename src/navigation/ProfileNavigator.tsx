import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ProfileStackParamList} from '../types';
import {
  ProfileScreen,
  AccountSettingsScreen,
  NotificationsScreen,
  SupportScreen,
  ContestShotScreen,
  FeatureRequestScreen,
  ReportBugScreen,
  DropLineScreen,
  FAQsScreen,
  TermsScreen,
  PrivacyScreen,
  GameRulesScreen,
} from '../screens';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export const ProfileNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="AccountSettings" component={AccountSettingsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Support" component={SupportScreen} />
      <Stack.Screen name="ContestShot" component={ContestShotScreen} />
      <Stack.Screen name="FeatureRequest" component={FeatureRequestScreen} />
      <Stack.Screen name="ReportBug" component={ReportBugScreen} />
      <Stack.Screen name="DropLine" component={DropLineScreen} />
      <Stack.Screen name="FAQs" component={FAQsScreen} />
      <Stack.Screen name="Terms" component={TermsScreen} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} />
      <Stack.Screen name="GameRules" component={GameRulesScreen} />
    </Stack.Navigator>
  );
};
