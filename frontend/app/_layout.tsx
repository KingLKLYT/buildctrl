import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Text } from 'react-native';
import { useBuildStore, generateInitialBuilds } from '../src/store/buildStore';
import { Colors } from '../src/constants/theme';
import { FeatureFlags } from '../src/config/features';

export default function RootLayout() {
  const { builds, addBuild, hasHydrated } = useBuildStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Set a timeout to handle web where hydration might not trigger
    const timeout = setTimeout(() => {
      setIsReady(true);
    }, 1000);

    if (hasHydrated) {
      clearTimeout(timeout);
      setIsReady(true);
    }

    return () => clearTimeout(timeout);
  }, [hasHydrated]);

  useEffect(() => {
    // Generate initial builds if empty after ready
    if (isReady && builds.length === 0) {
      const initialBuilds = generateInitialBuilds();
      initialBuilds.forEach((build) => addBuild(build));
    }
  }, [isReady, builds.length]);

  // Show loading while hydrating from AsyncStorage
  if (!isReady) {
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
