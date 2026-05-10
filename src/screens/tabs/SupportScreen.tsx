import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {ProfileStackParamList} from '../../types';

type SupportScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'Support'
>;

type SupportScreenProps = {
  navigation: SupportScreenNavigationProp;
};

export const SupportScreen = ({navigation}: SupportScreenProps) => {
  const supportItems = [
    {
      icon: '⚠️',
      title: 'Contest a Shot',
      subtitle: "Think we screwed up? We'll take another look.",
      onPress: () => navigation.navigate('ContestShot'),
    },
    {
      icon: '💡',
      title: 'Submit a Feature Request',
      subtitle: 'Have an idea? Tell our CGO all about it.',
      onPress: () => navigation.navigate('FeatureRequest'),
    },
    {
      icon: '🐛',
      title: 'Report a Bug',
      subtitle: 'Tech acting up? Connect with our CTO.',
      onPress: () => navigation.navigate('ReportBug'),
    },
    {
      icon: '✉️',
      title: 'Drop a Line',
      subtitle: 'Just want to chat? Reach out to our CEO.',
      onPress: () => navigation.navigate('DropLine'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        {supportItems.map((item, index) => (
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 32,
    color: COLORS.white,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.white,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    gap: SPACING.md,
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  chevron: {
    fontSize: 28,
    color: COLORS.gray,
    fontWeight: '300',
  },
});
