import React, { useMemo, useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, Line, Defs, RadialGradient, Stop } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Colors } from '../constants/theme';
import { FeatureFlags } from '../config/features';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CircuitDot {
  id: number;
  cx: number;
  cy: number;
  r: number;
  baseOpacity: number;
}

interface CircuitLine {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

function GlowingDot({ dot }: { dot: CircuitDot }) {
  const opacity = useSharedValue(dot.baseOpacity);

  useEffect(() => {
    opacity.value = withDelay(
      Math.random() * 2000,
      withRepeat(
        withTiming(dot.baseOpacity * 0.3, {
          duration: 1500 + Math.random() * 1000,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    opacity: opacity.value,
  }));

  return (
    <>
      {/* Glow effect */}
      <AnimatedCircle
        cx={dot.cx}
        cy={dot.cy}
        r={dot.r * 4}
        fill="url(#dotGlow)"
        animatedProps={animatedProps}
      />
      {/* Core dot */}
      <AnimatedCircle
        cx={dot.cx}
        cy={dot.cy}
        r={dot.r}
        fill={Colors.accent}
        animatedProps={animatedProps}
      />
    </>
  );
}

export default function CircuitBackground() {
  // If circuit background is disabled, render simple background
  if (!FeatureFlags.ENABLE_CIRCUIT_BACKGROUND) {
    return <View style={styles.container} />;
  }

  // Generate circuit pattern data (memoized for performance)
  const { dots, lines } = useMemo(() => {
    const generatedDots: CircuitDot[] = [];
    const generatedLines: CircuitLine[] = [];

    // Generate glowing dots
    for (let i = 0; i < 25; i++) {
      generatedDots.push({
        id: i,
        cx: Math.random() * SCREEN_WIDTH,
        cy: Math.random() * SCREEN_HEIGHT,
        r: Math.random() * 3 + 1.5,
        baseOpacity: Math.random() * 0.5 + 0.3,
      });
    }

    // Generate circuit lines
    for (let i = 0; i < 15; i++) {
      const startX = Math.random() * SCREEN_WIDTH;
      const startY = Math.random() * SCREEN_HEIGHT;
      const isHorizontal = Math.random() > 0.5;
      const length = Math.random() * 100 + 50;

      generatedLines.push({
        id: i,
        x1: startX,
        y1: startY,
        x2: isHorizontal ? startX + length : startX,
        y2: isHorizontal ? startY : startY + length,
        opacity: Math.random() * 0.2 + 0.05,
      });
    }

    return { dots: generatedDots, lines: generatedLines };
  }, []);

  return (
    <View style={styles.container}>
      <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT} style={styles.svg}>
        <Defs>
          <RadialGradient id="dotGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={Colors.accent} stopOpacity="0.9" />
            <Stop offset="50%" stopColor={Colors.accent} stopOpacity="0.3" />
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

        {/* Animated Glowing Dots */}
        {dots.map((dot) => (
          <GlowingDot key={`dot-${dot.id}`} dot={dot} />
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
