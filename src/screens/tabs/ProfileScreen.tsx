import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {CompositeNavigationProp} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {useAuth} from '../../hooks';
import {Button} from '../../components';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {ProfileStackParamList, MainTabParamList} from '../../types';

type ProfileScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<ProfileStackParamList, 'ProfileMain'>,
  BottomTabNavigationProp<MainTabParamList>
>;

type ProfileScreenProps = {
  navigation: ProfileScreenNavigationProp;
};

export const ProfileScreen = ({navigation}: ProfileScreenProps) => {
  const {logout} = useAuth();

  const menuItems = [
    {
      icon: '👤',
      title: 'Account Settings',
      subtitle: 'Update profile, email, phone',
      onPress: () => navigation.navigate('AccountSettings'),
    },
    {
      icon: '🔔',
      title: 'Notifications',
      subtitle: 'Push, email, SMS preferences',
      onPress: () => navigation.navigate('Notifications'),
    },
    {
      icon: '💬',
      title: 'Support',
      subtitle: 'Contest shots and reach out to the team',
      onPress: () => navigation.navigate('Support'),
    },
    {
      icon: '❓',
      title: 'FAQs',
      subtitle: 'Frequently asked questions',
      onPress: () => navigation.navigate('FAQs'),
    },
  ];

  const footerLinks = [
    {title: 'Terms & Conditions', onPress: () => navigation.navigate('Terms')},
    {title: 'Privacy Policy', onPress: () => navigation.navigate('Privacy')},
    {
      title: 'Official Game Rules',
      onPress: () => navigation.navigate('GameRules'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out Button */}
        <Button
          title="SIGN OUT"
          onPress={logout}
          style={styles.signOutButton}
        />

        {/* Footer Links */}
        <View style={styles.footerLinks}>
          {footerLinks.map((link, index) => (
            <TouchableOpacity key={index} onPress={link.onPress}>
              <Text style={styles.footerLinkText}>{link.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  menuContainer: {
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  menuIcon: {
    fontSize: 18,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray,
  },
  chevron: {
    fontSize: 24,
    color: COLORS.white,
    marginLeft: SPACING.sm,
  },
  signOutButton: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.lg,
  },
  footerLinkText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.white,
    textDecorationLine: 'underline',
  },
});
