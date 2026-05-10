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

type TermsScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'Terms'
>;

type TermsScreenProps = {
  navigation: TermsScreenNavigationProp;
};

export const TermsScreen = ({navigation}: TermsScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Terms & Conditions</Text>
          <Text style={styles.introText}>
            Please read these Terms & Conditions carefully before using this
            application. By accessing or using our platform, you agree to follow
            the rules, responsibilities, and guidelines outlined here. These
            terms are designed to ensure a safe, secure, and fair experience for
            all users.
          </Text>

          <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
          <Text style={styles.sectionText}>
            By accessing and using this application, you accept and agree to be
            bound by the terms and provision of this agreement.
          </Text>

          <Text style={styles.sectionTitle}>2. User Responsibilities</Text>
          <Text style={styles.sectionText}>
            You are responsible for maintaining the confidentiality of your
            account and password. You agree to accept responsibility for all
            activities that occur under your account.
          </Text>

          <Text style={styles.sectionTitle}>3. Prohibited Activities</Text>
          <Text style={styles.sectionText}>
            You may not use the service for any illegal or unauthorized purpose.
            You must not transmit any worms, viruses, or malicious code.
          </Text>

          <Text style={styles.sectionTitle}>4. Account Security</Text>
          <Text style={styles.sectionText}>
            You may not use the service for any illegal or unauthorized purpose.
            You must not transmit any worms, viruses, or any malicious or
            harmful code.
          </Text>

          <Text style={styles.sectionTitle}>5. Intellectual Property</Text>
          <Text style={styles.sectionText}>
            All content, design, text, graphics, and other materials within the
            application are the property of the company and are protected by
            applicable copyright and intellectual property laws.
          </Text>

          <Text style={styles.sectionTitle}>6. Modifications to Terms</Text>
          <Text style={styles.sectionText}>
            We reserve the right to modify these terms at any time. Continued
            use of the application constitutes acceptance of any changes.
          </Text>

          <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
          <Text style={styles.sectionText}>
            The company shall not be liable for any damages arising from the use
            or inability to use the service, even if advised of the possibility
            of such damages.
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
