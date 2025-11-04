import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '@styles/theme';
import { getTimeOfDay } from '@utils/timeBasedSky';

export default function App() {
  const timeOfDay = getTimeOfDay();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Welcome to Rhythm!</Text>
        <Text style={styles.subtitle}>Track rhythms, not streaks</Text>
        <Text style={styles.timeInfo}>Current time: {timeOfDay}</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Theme.spacing.screenPadding,
  },
  card: {
    backgroundColor: Theme.colors.ui.cardBackground,
    padding: Theme.spacing.cardPadding,
    borderRadius: Theme.borderRadius.xl,
    alignItems: 'center',
    ...Theme.shadows.soft,
  },
  heading: {
    ...Theme.typography.h1,
    color: Theme.colors.ui.textPrimary,
    marginBottom: Theme.spacing.sm,
  },
  subtitle: {
    ...Theme.typography.body,
    color: Theme.colors.ui.textSecondary,
    marginBottom: Theme.spacing.md,
  },
  timeInfo: {
    ...Theme.typography.small,
    color: Theme.colors.ui.buffer,
  },
});
