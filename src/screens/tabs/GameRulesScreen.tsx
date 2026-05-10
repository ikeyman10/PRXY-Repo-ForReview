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

type GameRulesScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'GameRules'
>;

type GameRulesScreenProps = {
  navigation: GameRulesScreenNavigationProp;
};

export const GameRulesScreen = ({navigation}: GameRulesScreenProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Game Rules</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Game Rules & Confirmation</Text>
          <Text style={styles.introText}>
            Before you start playing, please review and agree to these rules.
            Following these guidelines ensures a safe, fair, and enjoyable
            experience for all players.
          </Text>

          <Text style={styles.sectionTitle}>1. Fair Play</Text>
          <Text style={styles.sectionText}>
            All players must engage in fair gameplay. Using cheats, hacks, or
            exploits is strictly prohibited and may lead to account suspension.
          </Text>

          <Text style={styles.sectionTitle}>2. Age Restrictions</Text>
          <Text style={styles.sectionText}>
            You must be 18 years or older to participate. By accepting, you
            confirm that you meet the age requirement.
          </Text>

          <Text style={styles.sectionTitle}>3. Responsible Gaming</Text>
          <Text style={styles.sectionText}>
            We encourage responsible gaming. Set limits on your playtime and
            spending, and contact our support team if you need help.
          </Text>

          <Text style={styles.sectionTitle}>4. Account Security</Text>
          <Text style={styles.sectionText}>
            You are responsible for keeping your account information safe. Do
            not share your login credentials with others.
          </Text>

          <Text style={styles.sectionTitle}>5. Prohibited Behavior</Text>
          <Text style={styles.sectionText}>
            Harassment, offensive language, or any disruptive behavior toward
            other players is not allowed and may result in penalties.
          </Text>

          <Text style={styles.sectionTitle}>6. Changes to Rules</Text>
          <Text style={styles.sectionText}>
            Game rules may be updated at any time. Continued use of the game
            constitutes acceptance of any changes.
          </Text>

          <Text style={styles.sectionTitle}>7. Dispute Resolution</Text>
          <Text style={styles.sectionText}>
            If you have concerns about gameplay or scoring, use the contest
            feature to submit a dispute. Our team will review all submissions
            fairly.
          </Text>

          <Text style={styles.sectionTitle}>8. Prize Distribution</Text>
          <Text style={styles.sectionText}>
            Winnings will be credited to your wallet within 24 hours of
            challenge completion. You may withdraw funds at any time according
            to our payment policies.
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
