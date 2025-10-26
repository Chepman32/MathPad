import {
  withSpring,
  withTiming,
  Easing,
  WithSpringConfig,
  WithTimingConfig,
} from 'react-native-reanimated';
import {SpringConfig} from '@/types';
import {animations} from '@/theme/tokens';

// Spring Animation Presets
export const springPresets = {
  default: animations.spring.default,
  gentle: animations.spring.gentle,
  bouncy: animations.spring.bouncy,
  snappy: animations.spring.snappy,
};

// Timing Animation Presets
export const timingPresets = {
  quick: {duration: animations.timing.quick, easing: Easing.out(Easing.cubic)},
  default: {duration: animations.timing.default, easing: Easing.out(Easing.cubic)},
  slow: {duration: animations.timing.slow, easing: Easing.out(Easing.cubic)},
};

// Helper Functions
export const createSpring = (
  toValue: number,
  config?: Partial<SpringConfig>,
): number => {
  return withSpring(toValue, {
    ...springPresets.default,
    ...config,
  } as WithSpringConfig);
};

export const createTiming = (
  toValue: number,
  config?: Partial<WithTimingConfig>,
): number => {
  return withTiming(toValue, {
    ...timingPresets.default,
    ...config,
  });
};

// Scale Animation
export const scaleAnimation = (pressed: boolean): number => {
  'worklet';
  return withSpring(pressed ? 0.96 : 1, springPresets.default as WithSpringConfig);
};

// Opacity Animation
export const opacityAnimation = (visible: boolean, duration = 300): number => {
  'worklet';
  return withTiming(visible ? 1 : 0, {
    duration,
    easing: Easing.inOut(Easing.ease),
  });
};

// Translate Animation
export const translateYAnimation = (
  show: boolean,
  distance = -8,
  config?: Partial<SpringConfig>,
): number => {
  'worklet';
  return withSpring(show ? distance : 0, {
    ...springPresets.default,
    ...config,
  } as WithSpringConfig);
};

// Rotate Animation
export const rotateAnimation = (degrees: number, duration = 300): number => {
  'worklet';
  return withTiming(degrees, {
    duration,
    easing: Easing.inOut(Easing.ease),
  });
};

// Interpolation helpers
export const interpolateColor = (
  progress: number,
  inputRange: number[],
  outputRange: string[],
): string => {
  'worklet';
  // Simple color interpolation (would need proper implementation)
  return outputRange[Math.floor(progress * (outputRange.length - 1))];
};
