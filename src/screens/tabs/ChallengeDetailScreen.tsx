import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {ChallengesStackParamList} from '../../types';

type Props = NativeStackScreenProps<
  ChallengesStackParamList,
  'ChallengeDetail'
>;

interface AccordionSection {
  id: string;
  title: string;
  content: JSX.Element;
}

export const ChallengeDetailScreen = ({route}: Props) => {
  const {challenge} = route.params;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const sections: AccordionSection[] = [
    {
      id: 'prizes',
      title: 'Challenge Prizes',
      content: (
        <View>
          <Text style={styles.sectionText}>• $250 for any shot within 10'</Text>
          <Text style={styles.sectionText}>
            • $10,000 for any shot within 5'
          </Text>
          <Text style={styles.sectionText}>
            • $1,000,000 if you can get 10' on all four holes
          </Text>
        </View>
      ),
    },
    {
      id: 'holes',
      title: 'Challenge Holes',
      content: (
        <View>
          <Text style={styles.sectionText}>
            • Challenge includes holes 3, 6, 12, and 15
          </Text>
        </View>
      ),
    },
    {
      id: 'rules',
      title: 'Challenge Rules',
      content: (
        <View>
          <Text style={styles.sectionText}>
            • You must use the golf tee on all holes
          </Text>
          <Text style={styles.sectionText}>
            • No mulligans - Only one shot per challenge
          </Text>
          <Text style={styles.sectionText}>
            • A hole-in-one wins you a prize during a paid round
          </Text>
        </View>
      ),
    },
    {
      id: 'sponsor',
      title: 'Sponsor Promotion',
      content: (
        <View>
          <Text style={styles.sectionText}>
            • Sponsored by Sun King Brewery
          </Text>
          <Text style={styles.sectionText}>
            • Get 50% off your round of golf
          </Text>
          <Text style={styles.sectionText}>
            • See store and receive a free beer
          </Text>
        </View>
      ),
    },
    {
      id: 'result',
      title: 'Challenge Result',
      content: (
        <View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Hole 3</Text>
            <Text style={styles.resultValue}>-</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Hole 8</Text>
            <Text style={styles.resultValue}>-</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Hole 12</Text>
            <Text style={styles.resultValue}>-</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Hole 15</Text>
            <Text style={styles.resultValue}>-</Text>
          </View>
          <View style={[styles.resultRow, styles.earningsRow]}>
            <Text style={[styles.resultLabel, styles.earningsLabel]}>
              Earnings
            </Text>
            <Text style={[styles.resultValue, styles.earningsValue]}>-</Text>
          </View>
        </View>
      ),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Challenge Card */}
        <View style={styles.card}>
          <View
            style={[
              styles.cardHeader,
              {backgroundColor: challenge.backgroundColor},
            ]}>
            <View style={styles.cardOverlay}>
              <Text style={styles.cardPresenter}>{challenge.title}</Text>
              <Text style={styles.cardAmount}>{challenge.amount}</Text>
              <Text style={styles.cardChallengeName}>
                {challenge.challengeName}
              </Text>
              <View style={styles.sponsorContainer}>
                <Text style={styles.sponsoredBy}>SPONSORED BY</Text>
                <View style={styles.sponsorLogo}>
                  <Text style={styles.sponsorText}>{challenge.sponsor}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.cardCourse}>{challenge.golfCourse}</Text>
            <View style={styles.cardDetails}>
              <Text style={styles.cardDetailText}>
                {challenge.status === 'completed'
                  ? challenge.entryFee
                  : `Entry Fee: ${challenge.entryFee}`}
              </Text>
              <Text style={styles.cardDetailSeparator}>|</Text>
              <Text style={styles.cardDetailText}>
                {challenge.status === 'completed'
                  ? challenge.cashPrize
                  : `Cash Prize: ${challenge.cashPrize}`}
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.registerButton,
                challenge.status === 'registered' && styles.registeredButton,
                challenge.status === 'completed' && styles.completedButton,
              ]}
              disabled={challenge.status === 'completed'}>
              <Text
                style={[
                  styles.registerButtonText,
                  challenge.status === 'completed' &&
                    styles.completedButtonText,
                ]}>
                {challenge.status === 'registered'
                  ? 'REGISTERED - TAKE YOUR SHOT'
                  : challenge.status === 'completed'
                  ? 'CHALLENGE COMPLETED'
                  : 'REGISTER FOR CHALLENGE'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Accordion Sections */}
        {sections.map(section => {
          const isExpanded = expandedId === section.id;
          return (
            <View key={section.id} style={styles.accordionSection}>
              <TouchableOpacity
                style={styles.accordionHeader}
                onPress={() => toggleAccordion(section.id)}>
                <Text style={styles.accordionTitle}>{section.title}</Text>
                <Text style={styles.accordionIcon}>
                  {isExpanded ? '▲' : '▼'}
                </Text>
              </TouchableOpacity>
              {isExpanded && (
                <View style={styles.accordionContent}>{section.content}</View>
              )}
            </View>
          );
        })}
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
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.inputBorder,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
    marginTop: SPACING.md,
  },
  cardHeader: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardOverlay: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  cardPresenter: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  cardAmount: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: -2,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
  cardChallengeName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: SPACING.xs,
  },
  sponsorContainer: {
    marginTop: SPACING.md,
    alignItems: 'center',
  },
  sponsoredBy: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
    color: COLORS.white,
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  sponsorLogo: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
  },
  sponsorText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.black,
  },
  cardFooter: {
    backgroundColor: '#1a1a1a',
    padding: SPACING.md,
  },
  cardCourse: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  cardDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  cardDetailText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  cardDetailSeparator: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginHorizontal: SPACING.sm,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    borderRadius: 8,
    alignItems: 'center',
  },
  registeredButton: {
    backgroundColor: COLORS.primary,
  },
  completedButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  registerButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  completedButtonText: {
    color: COLORS.gray,
  },
  accordionSection: {
    backgroundColor: COLORS.darkGray,
    borderRadius: 8,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
  },
  accordionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
  },
  accordionIcon: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  accordionContent: {
    padding: SPACING.md,
    paddingTop: 0,
    gap: SPACING.xs,
  },
  sectionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    lineHeight: 20,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  resultLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  resultValue: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
  },
  earningsRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.inputBorder,
    marginTop: SPACING.xs,
    paddingTop: SPACING.sm,
  },
  earningsLabel: {
    fontWeight: '600',
  },
  earningsValue: {
    fontWeight: '600',
  },
});
