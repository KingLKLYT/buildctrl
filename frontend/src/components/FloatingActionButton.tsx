import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Spacing, FontSize } from '../constants/theme';
import { FeatureFlags } from '../config/features';

interface FABProps {
  onPress: () => void;
  onLongPressOption: (option: string) => void;
}

const RADIAL_OPTIONS = [
  { id: 'text', icon: 'text', label: 'Text', color: Colors.primary },
  { id: 'voice', icon: 'mic', label: 'Voice', color: Colors.accent },
  { id: 'scan', icon: 'scan', label: 'Scan', color: '#4CAF50' },
  { id: 'remix', icon: 'git-branch', label: 'Remix', color: '#9C27B0' },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function FloatingActionButton({ onPress, onLongPressOption }: FABProps) {
  const [showRadial, setShowRadial] = useState(false);
  const scale = useSharedValue(0);
  const rotation = useSharedValue(0);

  const handleLongPress = () => {
    setShowRadial(true);
    scale.value = withSpring(1, { damping: 12, stiffness: 150 });
    rotation.value = withTiming(1, { duration: 250 });
  };

  const closeRadial = () => {
    scale.value = withTiming(0, { duration: 200 });
    rotation.value = withTiming(0, { duration: 200 });
    setTimeout(() => setShowRadial(false), 200);
  };

  const handleOptionPress = (optionId: string) => {
    closeRadial();
    setTimeout(() => onLongPressOption(optionId), 250);
  };

  // Animated rotation style for FAB icon
  const rotationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(rotation.value, [0, 1], [0, 45])}deg` }],
  }));

  // Get animated style for each radial option
  const getRadialStyle = (index: number) => {
    const angle = (-180 + index * 45) * (Math.PI / 180);
    const radius = 100;
    const targetX = Math.cos(angle) * radius;
    const targetY = Math.sin(angle) * radius;

    return useAnimatedStyle(() => ({
      transform: [
        { translateX: interpolate(scale.value, [0, 1], [0, targetX]) },
        { translateY: interpolate(scale.value, [0, 1], [0, targetY]) },
        { scale: scale.value },
      ],
      opacity: scale.value,
    }));
  };

  return (
    <>
      {/* Main FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={onPress}
        onLongPress={handleLongPress}
        delayLongPress={400}
        activeOpacity={0.8}
      >
        <Animated.View style={rotationStyle}>
          <Ionicons name={showRadial ? 'close' : 'add'} size={32} color={Colors.text} />
        </Animated.View>
      </TouchableOpacity>

      {/* Radial Menu Modal */}
      <Modal
        visible={showRadial}
        transparent
        animationType="fade"
        onRequestClose={closeRadial}
      >
        <Pressable style={styles.overlay} onPress={closeRadial}>
          <View style={styles.radialContainer}>
            {RADIAL_OPTIONS.map((option, index) => (
              <Animated.View
                key={option.id}
                style={[
                  styles.radialOption,
                  { backgroundColor: option.color },
                  getRadialStyle(index),
                ]}
              >
                <TouchableOpacity
                  style={styles.radialOptionInner}
                  onPress={() => handleOptionPress(option.id)}
                >
                  <Ionicons name={option.icon as any} size={24} color={Colors.text} />
                  <Text style={styles.radialLabel}>{option.label}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}

            {/* Center close button */}
            <Animated.View style={[styles.centerClose, useAnimatedStyle(() => ({ opacity: scale.value }))]}>
              <TouchableOpacity onPress={closeRadial} style={styles.centerCloseInner}>
                <Ionicons name="close" size={28} color={Colors.text} />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 90,
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 100,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radialContainer: {
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radialOption: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  radialOptionInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  radialLabel: {
    fontSize: FontSize.xs,
    color: Colors.text,
    marginTop: 2,
    fontWeight: '600',
  },
  centerClose: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.cardBorder,
  },
  centerCloseInner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
