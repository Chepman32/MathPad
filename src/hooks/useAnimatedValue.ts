import {useSharedValue, useAnimatedStyle, withSpring, withTiming} from 'react-native-reanimated';
import {springPresets, timingPresets} from '@/utils/animations';
import {SpringConfig} from '@/types';

/**
 * Hook for animated values with spring animation
 */
export const useAnimatedSpring = (
  initialValue: number,
  config?: Partial<SpringConfig>,
) => {
  const value = useSharedValue(initialValue);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: value.value}],
  }));

  const animate = (toValue: number) => {
    'worklet';
    value.value = withSpring(toValue, {...springPresets.default, ...config});
  };

  return {value, animatedStyle, animate};
};

/**
 * Hook for animated values with timing animation
 */
export const useAnimatedTiming = (initialValue: number, duration = 300) => {
  const value = useSharedValue(initialValue);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: value.value,
  }));

  const animate = (toValue: number) => {
    'worklet';
    value.value = withTiming(toValue, {duration, ...timingPresets.default});
  };

  return {value, animatedStyle, animate};
};

/**
 * Hook for press animation
 */
export const usePressAnimation = () => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
    opacity: opacity.value,
  }));

  const onPressIn = () => {
    'worklet';
    scale.value = withSpring(0.96, springPresets.snappy);
    opacity.value = withSpring(0.8, springPresets.snappy);
  };

  const onPressOut = () => {
    'worklet';
    scale.value = withSpring(1, springPresets.snappy);
    opacity.value = withSpring(1, springPresets.snappy);
  };

  return {animatedStyle, onPressIn, onPressOut};
};
