import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Text } from 'react-native';
import { useBuildStore, generateInitialBuilds } from '../src/store/buildStore';
import { Colors } from '../src/constants/theme';
import { FeatureFlags } from '../src/config/features';

export default function RootLayout() {
  const { builds, addBuild, hasHydrated } = useBuildStore();

  useEffect(() => {
    // Wait for hydration, then generate initial builds if empty
    if (hasHydrated && builds.length === 0) {
      const initialBuilds = generateInitialBuilds();
      initialBuilds.forEach((build) => addBuild(build));
    }
  }, [hasHydrated, builds.length]);

  // Show loading while hydrating from AsyncStorage
  if (!hasHydrated) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: FeatureFlags.ENABLE_COMPLEX_ANIMATIONS ? 'slide_from_right' : 'none',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: 16,
  },
});
