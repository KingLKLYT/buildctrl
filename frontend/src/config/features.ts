/**
 * Feature Flags for BUILDCTRL
 * 
 * Dev Build Mode - All features enabled for native builds
 */

export const FeatureFlags = {
  // Animation features - ENABLED for Dev Build
  ENABLE_REANIMATED: true,
  ENABLE_COMPLEX_ANIMATIONS: true,
  ENABLE_SPRING_ANIMATIONS: true,
  
  // Visual features
  ENABLE_CIRCUIT_BACKGROUND: true, // SVG-based circuit pattern
  ENABLE_BLUR_EFFECTS: true,
  
  // Performance
  ENABLE_NATIVE_DRIVER: true,
  
  // Runtime info
  IS_EXPO_GO: false,
  IS_NATIVE_BUILD: true,
  DEBUG_MODE: __DEV__,
};

// Helper to check if animations should be enabled
export const shouldAnimate = () => {
  return FeatureFlags.ENABLE_COMPLEX_ANIMATIONS || FeatureFlags.ENABLE_SPRING_ANIMATIONS;
};

// Helper to get animation config
export const getAnimationConfig = () => ({
  useNativeDriver: FeatureFlags.ENABLE_NATIVE_DRIVER,
  duration: 300,
});

export default FeatureFlags;
