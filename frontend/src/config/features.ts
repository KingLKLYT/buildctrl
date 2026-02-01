/**
 * Feature Flags for BUILDCTRL
 * 
 * EXPO_GO_SAFE: Default mode - no native modules, no complex animations
 * NATIVE_BUILD: Enable advanced features when running as native build
 * 
 * v0.1: All animations disabled for Expo Go stability
 */

export const FeatureFlags = {
  // Animation features - ALL DISABLED for Expo Go
  ENABLE_REANIMATED: false,
  ENABLE_COMPLEX_ANIMATIONS: false,
  ENABLE_SPRING_ANIMATIONS: false,
  
  // Visual features
  ENABLE_CIRCUIT_BACKGROUND: false, // Stubbed for v0.1
  ENABLE_BLUR_EFFECTS: false,
  
  // Performance
  ENABLE_NATIVE_DRIVER: false,
  
  // Runtime detection will be done at component level
  IS_EXPO_GO: true, // Assume Expo Go for safety
  IS_NATIVE_BUILD: false,
  DEBUG_MODE: false,
};

// Helper to check if animations should be enabled
export const shouldAnimate = () => false;

// Helper to get animation config
export const getAnimationConfig = () => ({
  useNativeDriver: false,
  duration: 200,
});

export default FeatureFlags;
