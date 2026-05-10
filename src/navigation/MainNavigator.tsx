import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Text, StyleSheet} from 'react-native';
import {MainTabParamList} from '../types';
import {ProfileNavigator} from './ProfileNavigator';
import {ChallengesNavigator} from './ChallengesNavigator';
import {RankingsScreen, WalletScreen} from '../screens';
import {COLORS, FONT_SIZES, SPACING} from '../constants';

const Tab = createBottomTabNavigator<MainTabParamList>();

const CustomHeader = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>PRXY</Text>
      <Text style={styles.headerSubtitle}>GOLF LEAGUE</Text>
    </View>
  );
};

export const MainNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        headerStyle: {
          backgroundColor: COLORS.black,
          borderBottomWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          fontWeight: '600',
          color: COLORS.white,
        },
        headerTitle: () => <CustomHeader />,
        tabBarStyle: {
          backgroundColor: COLORS.black,
          borderTopWidth: 0,
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}>
      <Tab.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({color}) => (
            <Text style={{fontSize: 24, color}}>👤</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Challenges"
        component={ChallengesNavigator}
        options={{
          tabBarLabel: 'Challenges',
          tabBarIcon: ({color}) => (
            <Text style={{fontSize: 24, color}}>🏌️</Text>
          ),
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Rankings"
        component={RankingsScreen}
        options={{
          tabBarLabel: 'Rankings',
          tabBarIcon: ({color}) => (
            <Text style={{fontSize: 24, color}}>🏆</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          tabBarLabel: 'Wallet',
          tabBarIcon: ({color}) => (
            <Text style={{fontSize: 24, color}}>💳</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 2,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 2,
  },
});
