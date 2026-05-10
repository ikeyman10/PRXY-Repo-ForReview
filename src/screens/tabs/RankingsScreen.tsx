import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS, SPACING, FONT_SIZES } from '../../constants';

export const RankingsScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Rankings</Text>
        <Text style={styles.subtitle}>Global and tournament rankings</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Global Leaderboard</Text>
        <Text style={styles.placeholder}>
          Top players worldwide will be ranked here
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Ranking</Text>
        <Text style={styles.placeholder}>
          Your current rank and stats will be displayed here
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tournament Rankings</Text>
        <Text style={styles.placeholder}>
          Rankings by tournament will appear here
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.gray,
  },
  card: {
    backgroundColor: COLORS.darkGray,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
  cardTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: SPACING.sm,
  },
  placeholder: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray,
    fontStyle: 'italic',
  },
});
