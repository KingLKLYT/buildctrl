import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';

// Stubbed for v0.1 - renders plain background for stability
// SVG circuit pattern can be re-enabled in v0.2 with native builds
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
