import React, {useEffect} from 'react';
import {StyleSheet, View, Dimensions} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {Canvas, Group, Circle, vec} from '@shopify/react-native-skia';
import {useTheme} from '@/theme/ThemeContext';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onComplete}) => {
  const {colors} = useTheme();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    // Physics-based animation sequence
    scale.value = withSequence(
      withSpring(1.2, {stiffness: 180, damping: 12}),
      withSpring(1, {stiffness: 240, damping: 18}),
    );

    opacity.value = withTiming(1, {duration: 800, easing: Easing.out(Easing.cubic)});

    // Navigate after animation
    const timer = setTimeout(() => {
      opacity.value = withTiming(0, {duration: 300}, () => {
        onComplete();
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
    opacity: opacity.value,
  }));

  // Particle system for logo breakdown effect
  const particles = Array.from({length: 20}, (_, i) => ({
    x: SCREEN_WIDTH / 2 + (Math.random() - 0.5) * 100,
    y: SCREEN_HEIGHT / 2 + (Math.random() - 0.5) * 100,
    radius: Math.random() * 4 + 2,
    color: i % 2 === 0 ? colors.primary : colors.secondary,
  }));

  return (
    <View style={[styles.container, {backgroundColor: colors.background}]}>
      <Canvas style={styles.canvas}>
        <Group>
          {particles.map((particle, index) => (
            <Circle
              key={`particle-${index}`}
              c={vec(particle.x, particle.y)}
              r={particle.radius}
              color={particle.color}
              opacity={0.6}
            />
          ))}
        </Group>
      </Canvas>

      <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <Canvas style={styles.logo}>
          <Group>
            {/* Math symbol */}
            <Circle c={vec(75, 75)} r={40} color={colors.primary} />
            <Circle c={vec(75, 75)} r={30} color={colors.background} />
          </Group>
        </Canvas>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    ...StyleSheet.absoluteFillObject,
  },
  logoContainer: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 150,
  },
});
