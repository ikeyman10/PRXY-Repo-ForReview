import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Image,
  Alert,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import {useAuth} from '../../hooks';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {AuthStackParamList} from '../../types';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

type OnboardingScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;
  route: RouteProp<AuthStackParamList, 'Onboarding'>;
};

interface OnboardingPage {
  title: string;
  description: string;
}

const ONBOARDING_PAGES: OnboardingPage[] = [
  {
    title: 'TOP UP YOUR WALLET',
    description:
      'Add funds to your in-app wallet so you can enter and compete in PRXY challenges.',
  },
  {
    title: 'ENTER A PRXY CHALLENGE',
    description:
      'Decide which PRXY challenge you want to compete in and prepare to take your shot.',
  },
  {
    title: 'TAKE YOUR SHOT',
    description:
      'Our tech-powered flagstick device detects, tracks, and verifies every shot, automatically.',
  },
  {
    title: 'COMPETE. WIN. SHARE.',
    description:
      'Earn cash payouts, climb course & statewide leaderboards, and share your shot highlights.',
  },
];

export const OnboardingScreen = ({
  navigation,
  route,
}: OnboardingScreenProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const {phoneNumber} = route.params;
  const {login} = useAuth();

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const page = Math.round(offsetX / SCREEN_WIDTH);
    setCurrentPage(page);
  };

  const goToPage = (pageIndex: number) => {
    scrollViewRef.current?.scrollTo({
      x: pageIndex * SCREEN_WIDTH,
      animated: true,
    });
    setCurrentPage(pageIndex);
  };

  const handleNext = () => {
    if (currentPage < ONBOARDING_PAGES.length - 1) {
      goToPage(currentPage + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      goToPage(currentPage - 1);
    }
  };

  const handleSkip = async () => {
    // Skip to login - complete authentication
    await completeLogin();
  };

  const handleFinish = async () => {
    // User completed onboarding, complete authentication
    await completeLogin();
  };

  const completeLogin = async () => {
    setIsLoading(true);
    try {
      // Complete login with verified phone number
      await login({phoneNumber, code: '000000'});
    } catch (error) {
      Alert.alert(
        'Login Failed',
        error instanceof Error ? error.message : 'Please try again',
      );
    } finally {
      setIsLoading(false);
    }
    // User completed onboarding, navigate to OTP to verify phone and login
    navigation.navigate('OTP', {phoneNumber});
  };

  const isLastPage = currentPage === ONBOARDING_PAGES.length - 1;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo at top */}
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoIconText}>P</Text>
          </View>
          <Text style={styles.logoTitle}>PRXY</Text>
          <Text style={styles.logoSubtitle}>GOLF LEAGUE</Text>
        </View>

        {/* Scrollable pages */}
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}>
          {ONBOARDING_PAGES.map((page, index) => (
            <View key={index} style={styles.page}>
              <View style={styles.pageContent}>
                <Text style={styles.pageTitle}>{page.title}</Text>
                <Text style={styles.pageDescription}>{page.description}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Navigation controls */}
        <View style={styles.controls}>
          {/* Navigation arrows */}
          <View style={styles.navigationRow}>
            <TouchableOpacity
              style={[
                styles.navButton,
                currentPage === 0 && styles.navButtonDisabled,
              ]}
              onPress={handlePrevious}
              disabled={currentPage === 0 || isLoading}>
              <Text style={styles.navButtonText}>←</Text>
            </TouchableOpacity>

            {/* Page indicators */}
            <View style={styles.pageIndicators}>
              {ONBOARDING_PAGES.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.pageIndicator,
                    currentPage === index && styles.pageIndicatorActive,
                  ]}
                />
              ))}
            </View>

            <TouchableOpacity
              style={styles.navButton}
              onPress={handleNext}
              disabled={isLoading}>
              <Text style={styles.navButtonText}>→</Text>
            </TouchableOpacity>
          </View>

          {/* Skip or Finish button */}
          {isLastPage ? (
            <TouchableOpacity
              style={[styles.finishButton, isLoading && styles.buttonDisabled]}
              onPress={handleFinish}
              disabled={isLoading}>
              <Text style={styles.finishButtonText}>
                {isLoading ? 'LOADING...' : 'TAKE YOUR FIRST SHOT'}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleSkip} disabled={isLoading}>
              <Text style={styles.skipText}>SKIP</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  content: {
    flex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    paddingTop: SPACING.xl * 2,
    paddingBottom: SPACING.xl,
  },
  logoIcon: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  logoIconText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  logoTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 4,
  },
  logoSubtitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 2,
    fontStyle: 'italic',
  },
  scrollView: {
    flex: 1,
  },
  page: {
    width: SCREEN_WIDTH,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  pageContent: {
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: FONT_SIZES.xxl + 4,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.lg,
    letterSpacing: 1,
  },
  pageDescription: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: SPACING.md,
  },
  controls: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xl * 2,
  },
  navigationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  navButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonDisabled: {
    opacity: 0.3,
  },
  navButtonText: {
    fontSize: 28,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  pageIndicators: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  pageIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.darkGray,
  },
  pageIndicatorActive: {
    backgroundColor: COLORS.white,
  },
  skipText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: 2,
  },
  finishButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  finishButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 2,
  },
});
