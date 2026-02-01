import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Pressable, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../constants/theme';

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

export default function FloatingActionButton({ onPress, onLongPressOption }: FABProps) {
  const [showRadial, setShowRadial] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  
  const handleLongPress = () => {
    setShowRadial(true);
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };
  
  const closeRadial = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => setShowRadial(false));
  };
  
  const handleOptionPress = (optionId: string) => {
    closeRadial();
    onLongPressOption(optionId);
  };
  
  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });
  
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
        <Animated.View style={{ transform: [{ rotate: showRadial ? rotation : '0deg' }] }}>
          <Ionicons name="add" size={32} color={Colors.text} />
        </Animated.View>
      </TouchableOpacity>
      
      {/* Radial Menu Modal */}
      <Modal
        visible={showRadial}
        transparent
        animationType="none"
        onRequestClose={closeRadial}
      >
        <Pressable style={styles.overlay} onPress={closeRadial}>
          <View style={styles.radialContainer}>
            {RADIAL_OPTIONS.map((option, index) => {
              const angle = (-180 + (index * 45)) * (Math.PI / 180);
              const radius = 100;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              
              return (
                <Animated.View
                  key={option.id}
                  style={[
                    styles.radialOption,
                    {
                      transform: [
                        { translateX: scaleAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, x],
                        })},
                        { translateY: scaleAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, y],
                        })},
                        { scale: scaleAnim },
                      ],
                      backgroundColor: option.color,
                    },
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
              );
            })}
            
            {/* Center close button */}
            <TouchableOpacity style={styles.centerClose} onPress={closeRadial}>
              <Ionicons name="close" size={28} color={Colors.text} />
            </TouchableOpacity>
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
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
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
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.cardBorder,
  },
});
