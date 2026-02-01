import React, { useMemo, useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { Colors } from '../constants/theme';
import { FeatureFlags } from '../config/features';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Only import SVG on client side
let Svg: any = null;
let Circle: any = null;
let Line: any = null;
let Defs: any = null;
let RadialGradient: any = null;
let Stop: any = null;

if (Platform.OS !== 'web' || typeof window !== 'undefined') {
  try {
    const svg = require('react-native-svg');
    Svg = svg.Svg;
    Circle = svg.Circle;
    Line = svg.Line;
    Defs = svg.Defs;
    RadialGradient = svg.RadialGradient;
    Stop = svg.Stop;
  } catch (e) {
    // SVG not available
  }
}

interface CircuitDot {
  id: number;
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

interface CircuitLine {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

export default function CircuitBackground() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // If circuit background is disabled or not mounted, render simple background
  if (!FeatureFlags.ENABLE_CIRCUIT_BACKGROUND || !isMounted || !Svg) {
    return <View style={styles.container} />;
  }

  // Generate circuit pattern data
  const dots: CircuitDot[] = useMemo(() => {
    const generated: CircuitDot[] = [];
    for (let i = 0; i < 20; i++) {
      generated.push({
        id: i,
        cx: Math.random() * SCREEN_WIDTH,
        cy: Math.random() * SCREEN_HEIGHT,
        r: Math.random() * 3 + 1.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    return generated;
  }, []);

  const lines: CircuitLine[] = useMemo(() => {
    const generated: CircuitLine[] = [];
    for (let i = 0; i < 10; i++) {
      const startX = Math.random() * SCREEN_WIDTH;
      const startY = Math.random() * SCREEN_HEIGHT;
      const isHorizontal = Math.random() > 0.5;
      const length = Math.random() * 80 + 40;
      generated.push({
        id: i,
        x1: startX,
        y1: startY,
        x2: isHorizontal ? startX + length : startX,
        y2: isHorizontal ? startY : startY + length,
        opacity: Math.random() * 0.2 + 0.05,
      });
    }
    return generated;
  }, []);

  return (
    <View style={styles.container}>
      <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT} style={styles.svg}>
        <Defs>
          <RadialGradient id="dotGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={Colors.accent} stopOpacity="0.8" />
            <Stop offset="100%" stopColor={Colors.accent} stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Circuit Lines */}
        {lines.map((line) => (
          <Line
            key={`line-${line.id}`}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={Colors.primary}
            strokeWidth={1}
            opacity={line.opacity}
          />
        ))}

        {/* Glowing Dots */}
        {dots.map((dot) => (
          <React.Fragment key={`dot-${dot.id}`}>
            <Circle
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r * 3}
              fill="url(#dotGlow)"
              opacity={dot.opacity * 0.5}
            />
            <Circle
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill={Colors.accent}
              opacity={dot.opacity}
            />
          </React.Fragment>
        ))}
      </Svg>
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
    backgroundColor: Colors.background,
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
