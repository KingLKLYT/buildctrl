import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function CircuitBackground() {
  // Generate circuit dots
  const dots = [];
  for (let i = 0; i < 20; i++) {
    dots.push({
      id: i,
      left: Math.random() * width,
      top: Math.random() * height,
      size: Math.random() * 4 + 2,
      opacity: Math.random() * 0.4 + 0.1,
    });
  }
  
  // Generate circuit lines
  const lines = [];
  for (let i = 0; i < 8; i++) {
    lines.push({
      id: i,
      left: Math.random() * width,
      top: Math.random() * height,
      width: Math.random() * 100 + 50,
      rotation: Math.random() * 180,
      opacity: Math.random() * 0.15 + 0.05,
    });
  }
  
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.background, '#0D0D0D', Colors.background]}
        style={styles.gradient}
      />
      
      {/* Circuit Lines */}
      {lines.map((line) => (
        <View
          key={`line-${line.id}`}
          style={[
            styles.circuitLine,
            {
              left: line.left,
              top: line.top,
              width: line.width,
              opacity: line.opacity,
              transform: [{ rotate: `${line.rotation}deg` }],
            },
          ]}
        />
      ))}
      
      {/* Circuit Dots */}
      {dots.map((dot) => (
        <View
          key={`dot-${dot.id}`}
          style={[
            styles.circuitDot,
            {
              left: dot.left,
              top: dot.top,
              width: dot.size,
              height: dot.size,
              borderRadius: dot.size / 2,
              opacity: dot.opacity,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  circuitLine: {
    position: 'absolute',
    height: 1,
    backgroundColor: Colors.circuitLine,
  },
  circuitDot: {
    position: 'absolute',
    backgroundColor: Colors.circuitDot,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
});
