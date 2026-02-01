import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { useBuildStore, generateInitialBuilds } from '../src/store/buildStore';
import { Colors } from '../src/constants/theme';
import { FeatureFlags } from '../src/config/features';

export default function RootLayout() {
  const builds = useBuildStore((state) => state.builds);
  const addBuild = useBuildStore((state) => state.addBuild);

  useEffect(() => {
    // Generate initial builds if empty (runs on client only)
    if (builds.length === 0) {
      const initialBuilds = generateInitialBuilds();
      initialBuilds.forEach((build) => addBuild(build));
    }
  }, []);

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
});
