import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, FONT_SIZES } from '../constants';

export const LoadingScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();

    // Subtle rotation animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Circular logo with text */}
        <Animated.View
          style={[styles.circleContainer, { transform: [{ rotate: spin }] }]}
        >
          <View style={styles.circleBorder}>
            {/* Positioned text around circle */}
            <Text style={[styles.circleText, styles.textTop]}>PRXY</Text>
            <Text style={[styles.circleText, styles.textRight]}>GOLF</Text>
            <Text style={[styles.circleText, styles.textBottom]}>LEAGUE</Text>
          </View>
        </Animated.View>

        {/* Central P logo - non-rotating */}
        <View style={styles.centralLogo}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>P</Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.black,
  },
  logoContainer: {
    width: 300,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleContainer: {
    position: 'absolute',
    width: 300,
    height: 300,
  },
  circleBorder: {
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 4,
    borderColor: COLORS.white,
    position: 'relative',
  },
  centralLogo: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  logoText: {
    fontSize: 60,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  circleText: {
    position: 'absolute',
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 6,
  },
  textTop: {
    top: 20,
    left: '50%',
    transform: [{ translateX: -40 }],
  },
  textRight: {
    right: 35,
    top: '50%',
    transform: [{ translateY: -12 }, { rotate: '90deg' }],
  },
  textBottom: {
    bottom: 15,
    left: '50%',
    transform: [{ translateX: -55 }, { rotate: '180deg' }],
  },
});
