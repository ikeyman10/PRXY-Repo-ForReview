import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {Dropdown} from '../../components';
import {Challenge, ChallengesStackParamList} from '../../types';

type Props = NativeStackScreenProps<ChallengesStackParamList, 'ChallengesList'>;

export const TourneyScreen = ({navigation}: Props) => {
  const [selectedCourse, setSelectedCourse] = useState('Pines at Eagle Creek');

  const challenges: Challenge[] = [
    {
      id: '1',
      title: 'PINES AT EAGLE CREEK PRESENTS',
      amount: '$1,000,000',
      challengeName: 'PAR 3 CHALLENGE',
      golfCourse: 'Pines at Eagle Creek Golf Club',
      entryFee: '$10',
      cashPrize: '$1,000,000',
      sponsor: 'Sun King Brewery',
      backgroundColor: '#3a5a40',
      status: 'registered',
    },
    {
      id: '2',
      title: 'PINES AT EAGLE CREEK PRESENTS',
      amount: '$1,000,000',
      challengeName: 'PAR 3 CHALLENGE',
      golfCourse: 'Pines at Eagle Creek Golf Club',
      entryFee: '$10',
      cashPrize: '$1,000,000',
      sponsor: 'Sun King Brewery',
      backgroundColor: '#3a5a40',
      status: 'available',
    },
    {
      id: '3',
      title: 'PINES AT EAGLE CREEK PRESENTS',
      amount: '10 FOOT',
      challengeName: 'HOLE 8 CHALLENGE',
      golfCourse: 'Pines at Eagle Creek Golf Club',
      entryFee: 'Completed: 4/11/2026',
      cashPrize: 'Earnings: $250',
      sponsor: 'Golf Galaxy',
      backgroundColor: '#4a6fa5',
      status: 'completed',
    },
  ];

  const renderChallengeCard = ({item}: {item: Challenge}) => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate('ChallengeDetail', {challenge: item})
        }
        activeOpacity={0.8}>
        <View style={styles.card}>
          <View
            style={[
              styles.cardHeader,
              {backgroundColor: item.backgroundColor},
            ]}>
            <View style={styles.cardOverlay}>
              <Text style={styles.cardPresenter}>{item.title}</Text>
              <Text style={styles.cardAmount}>{item.amount}</Text>
              <Text style={styles.cardChallengeName}>{item.challengeName}</Text>
              <View style={styles.sponsorContainer}>
                <Text style={styles.sponsoredBy}>SPONSORED BY</Text>
                <View style={styles.sponsorLogo}>
                  <Text style={styles.sponsorText}>{item.sponsor}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <Text style={styles.cardCourse}>{item.golfCourse}</Text>
            <View style={styles.cardDetails}>
              <Text style={styles.cardDetailText}>
                {item.status === 'completed'
                  ? item.entryFee
                  : `Entry Fee: ${item.entryFee}`}
              </Text>
              <Text style={styles.cardDetailSeparator}>|</Text>
              <Text style={styles.cardDetailText}>
                {item.status === 'completed'
                  ? item.cashPrize
                  : `Cash Prize: ${item.cashPrize}`}
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.registerButton,
                item.status === 'registered' && styles.registeredButton,
                item.status === 'completed' && styles.completedButton,
              ]}
              disabled={item.status === 'completed'}>
              <Text
                style={[
                  styles.registerButtonText,
                  item.status === 'completed' && styles.completedButtonText,
                ]}>
                {item.status === 'registered'
                  ? 'REGISTERED - TAKE YOUR SHOT'
                  : item.status === 'completed'
                  ? 'CHALLENGE COMPLETED'
                  : 'REGISTER FOR CHALLENGE'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Dropdown
          value={selectedCourse}
          placeholder="Select golf course"
          onPress={() => {}}
          containerStyle={styles.dropdown}
        />
      </View>

      <FlatList
        data={challenges}
        renderItem={renderChallengeCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  dropdown: {
    marginBottom: 0,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.inputBorder,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
  },
  cardHeader: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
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
});
