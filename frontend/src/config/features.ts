import { Platform } from 'react-native';
import Constants from 'expo-constants';

/**
 * Feature Flags for BUILDCTRL
 * 
 * EXPO_GO_SAFE: Default mode - no native modules, no complex animations
 * NATIVE_BUILD: Enable advanced features when running as native build
 */

// Detect if running in Expo Go vs native build
const isExpoGo = Constants.appOwnership === 'expo';
const isNativeBuild = Constants.appOwnership === 'standalone' || Constants.appOwnership === null;

export const FeatureFlags = {
  // Animation features
  ENABLE_REANIMATED: false, // Keep disabled until native build
  ENABLE_COMPLEX_ANIMATIONS: !isExpoGo && isNativeBuild,
  ENABLE_SPRING_ANIMATIONS: !isExpoGo && isNativeBuild,
  
  // Visual features
  ENABLE_CIRCUIT_BACKGROUND: true, // SVG-based, Expo Go safe
  ENABLE_BLUR_EFFECTS: !isExpoGo, // expo-blur can be heavy in Expo Go
  
  // Performance
  ENABLE_NATIVE_DRIVER: !isExpoGo && isNativeBuild,
  
  // Debug
  IS_EXPO_GO: isExpoGo,
  IS_NATIVE_BUILD: isNativeBuild,
  DEBUG_MODE: __DEV__,
};

// Helper to check if animations should be enabled
export const shouldAnimate = () => {
  return FeatureFlags.ENABLE_COMPLEX_ANIMATIONS || FeatureFlags.ENABLE_SPRING_ANIMATIONS;
};

// Helper to get animation config
export const getAnimationConfig = () => {
  if (FeatureFlags.ENABLE_NATIVE_DRIVER) {
    return {
      useNativeDriver: true,
      duration: 300,
    };
  }
  return {
    useNativeDriver: false,
    duration: 200, // Shorter for JS-driven animations
  };
};

export default FeatureFlags;
