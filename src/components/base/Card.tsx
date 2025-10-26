import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useTheme} from '@/theme/ThemeContext';
import {springPresets} from '@/utils/animations';
import {elevation} from '@/theme/tokens';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  elevated?: boolean;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  onLongPress,
  elevated = true,
  style,
}) => {
  const {colors, spacing} = useTheme();
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}, {translateY: translateY.value}],
  }));

  const tap = Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(0.98, springPresets.snappy);
      translateY.value = withSpring(-2, springPresets.snappy);
    })
    .onFinalize(() => {
      scale.value = withSpring(1, springPresets.snappy);
      translateY.value = withSpring(0, springPresets.snappy);
    })
    .onEnd(() => {
      if (onPress) onPress();
    });

  const longPress = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      if (onLongPress) onLongPress();
    });

  const composed = Gesture.Race(tap, longPress);

  return (
    <GestureDetector gesture={composed}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            padding: spacing.md,
          },
          elevated && elevation.medium,
          animatedStyle,
          style,
        ]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
});
