import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';

// Stubbed for v0.1 - renders nothing to ensure Expo Go compatibility
export default function CircuitBackground() {
  return <View style={styles.container} />;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.background,
  },
});
