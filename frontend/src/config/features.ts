import { Platform } from 'react-native';

/**
 * Feature Flags for BUILDCTRL
 * 
 * EXPO_GO_SAFE: Default mode - no native modules, no complex animations
 * NATIVE_BUILD: Enable advanced features when running as native build
 */

// Safe detection that works during SSR
const getAppOwnership = () => {
  try {
    // Only try to access Constants on client side
    if (typeof window !== 'undefined' || Platform.OS !== 'web') {
      const Constants = require('expo-constants').default;
      return Constants.appOwnership;
    }
  } catch (e) {
    // Constants not available during SSR
  }
  return null;
};

// Detect if running in Expo Go vs native build
const appOwnership = getAppOwnership();
const isExpoGo = appOwnership === 'expo';
const isNativeBuild = appOwnership === 'standalone' || appOwnership === null;

export const FeatureFlags = {
  // Animation features
  ENABLE_REANIMATED: false, // Keep disabled until native build
  ENABLE_COMPLEX_ANIMATIONS: false, // Disabled for Expo Go safety
  ENABLE_SPRING_ANIMATIONS: false, // Disabled for Expo Go safety
  
  // Visual features
  ENABLE_CIRCUIT_BACKGROUND: true, // SVG-based, Expo Go safe
  ENABLE_BLUR_EFFECTS: false, // Disabled for stability
  
  // Performance
  ENABLE_NATIVE_DRIVER: false, // Disabled for Expo Go
  
  // Debug
  IS_EXPO_GO: isExpoGo,
  IS_NATIVE_BUILD: isNativeBuild,
  DEBUG_MODE: typeof __DEV__ !== 'undefined' ? __DEV__ : false,
};

// Helper to check if animations should be enabled
export const shouldAnimate = () => {
  return FeatureFlags.ENABLE_COMPLEX_ANIMATIONS || FeatureFlags.ENABLE_SPRING_ANIMATIONS;
};

// Helper to get animation config
export const getAnimationConfig = () => {
  return {
    useNativeDriver: false,
    duration: 200,
  };
};

export default FeatureFlags;
