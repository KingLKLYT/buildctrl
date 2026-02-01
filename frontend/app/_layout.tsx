import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { useBuildStore, generateInitialBuilds } from '../src/store/buildStore';
import { Colors } from '../src/constants/theme';

export default function RootLayout() {
  const { builds, addBuild, loadSavedIds } = useBuildStore();
  
  useEffect(() => {
    loadSavedIds();
    
    // Generate initial builds if empty
    if (builds.length === 0) {
      const initialBuilds = generateInitialBuilds();
      initialBuilds.forEach(build => addBuild(build));
    }
  }, []);
  
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'none', // Disable animations for Expo Go compatibility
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
