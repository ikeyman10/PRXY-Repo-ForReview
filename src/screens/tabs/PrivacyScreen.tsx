import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {ProfileStackParamList} from '../../types';

type PrivacyScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'Privacy'
>;

type PrivacyScreenProps = {
  navigation: PrivacyScreenNavigationProp;
};

export const PrivacyScreen = ({navigation}: PrivacyScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Privacy & Terms of Service</Text>
          <Text style={styles.introText}>
            Your privacy and security are important to us. By using this
            application, you agree to our terms regarding information
            collection, use, and protection. These rules help us provide a safe
            and personalized experience for all users.
          </Text>

          <Text style={styles.sectionTitle}>1. Information Collection</Text>
          <Text style={styles.sectionText}>
            We collect information you provide directly, such as your name,
            email, phone number, and other contact details, to help us serve you
            better.
          </Text>

          <Text style={styles.sectionTitle}>2. Use of Information</Text>
          <Text style={styles.sectionText}>
            Your information is used to provide, maintain, and improve our
            services, communicate with you, and customize your experience.
          </Text>

          <Text style={styles.sectionTitle}>3. Data Protection</Text>
          <Text style={styles.sectionText}>
            We take security seriously and implement measures to protect your
            data from unauthorized access, use, or disclosure.
          </Text>

          <Text style={styles.sectionTitle}>4. Cookies & Tracking</Text>
          <Text style={styles.sectionText}>
            We may use cookies and similar technologies to enhance your
            experience and analyze how the application is used.
          </Text>

          <Text style={styles.sectionTitle}>5. Sharing of Information</Text>
          <Text style={styles.sectionText}>
            We do not sell your personal data. Information may only be shared
            with trusted partners to provide services, as required by law, or to
            protect rights and safety.
          </Text>

          <Text style={styles.sectionTitle}>6. Your Rights</Text>
          <Text style={styles.sectionText}>
            You have the right to access, update, or delete your personal
            information. Contact our support team for assistance with your data
            rights.
          </Text>

          <Text style={styles.sectionTitle}>7. Changes to Privacy Policy</Text>
          <Text style={styles.sectionText}>
            We may update this privacy policy from time to time. Continued use
            of the application after changes are posted constitutes acceptance
            of the updated policy.
          </Text>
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
    fontSize: FONT_SIZES.lg,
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
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  cardTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: SPACING.md,
  },
  introText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    lineHeight: 20,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.white,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  sectionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    lineHeight: 20,
  },
});
