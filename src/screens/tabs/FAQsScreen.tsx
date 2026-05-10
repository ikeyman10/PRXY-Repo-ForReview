import React, {useState} from 'react';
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

type FAQsScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'FAQs'
>;

type FAQsScreenProps = {
  navigation: FAQsScreenNavigationProp;
};

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const FAQsScreen = ({navigation}: FAQsScreenProps) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: 'How do I join a PRXY Challenge?',
      answer:
        'To join a PRXY Challenge, navigate to the Tourney tab, browse available challenges, and tap on the one you want to join. Follow the prompts to enter and submit your entry fee.',
    },
    {
      id: 2,
      question: 'What happens if my shot is contested?',
      answer:
        'If your shot is contested, our team will review the submission along with any supporting evidence. You will be notified of the decision within 24-48 hours. If the contest is upheld, appropriate action will be taken.',
    },
    {
      id: 3,
      question: 'How do I add funds to my wallet?',
      answer:
        'Navigate to the Wallet tab and tap "Top Up". You can add funds using a credit card, debit card, or other supported payment methods. Minimum deposit is $10.',
    },
    {
      id: 4,
      question: 'When do I receive my winnings?',
      answer:
        'Winnings are automatically credited to your wallet once the challenge concludes and results are verified. This typically happens within 24 hours of challenge completion. You can withdraw funds at any time from your wallet.',
    },
    {
      id: 5,
      question: 'Can I play multiple challenges at once?',
      answer:
        'Yes! You can participate in as many active challenges as you like. Each challenge is independent, and you can track all your active challenges in the Tourney tab.',
    },
  ];

  const toggleAccordion = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Frequently Asked Questions</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {faqs.map(faq => (
          <TouchableOpacity
            key={faq.id}
            style={styles.accordionItem}
            onPress={() => toggleAccordion(faq.id)}
            activeOpacity={0.7}>
            <View style={styles.accordionHeader}>
              <Text style={styles.question}>{faq.question}</Text>
              <Text style={styles.chevron}>
                {expandedId === faq.id ? '▲' : '▼'}
              </Text>
            </View>
            {expandedId === faq.id && (
              <Text style={styles.answer}>{faq.answer}</Text>
            )}
          </TouchableOpacity>
        ))}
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
  accordionItem: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 8,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    backgroundColor: 'transparent',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  question: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
    marginRight: SPACING.sm,
  },
  chevron: {
    fontSize: 10,
    color: COLORS.white,
  },
  answer: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    marginTop: SPACING.sm,
    lineHeight: 20,
  },
});
