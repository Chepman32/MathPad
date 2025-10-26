import {GestureConfig, GestureType} from '@/types';
import {
  Gesture,
  GestureType as RNGestureType,
} from 'react-native-gesture-handler';

export const createGesture = (config: GestureConfig): RNGestureType => {
  switch (config.type) {
    case 'tap':
      return Gesture.Tap()
        .numberOfTaps(1)
        .maxDuration(250);

    case 'doubleTap':
      return Gesture.Tap()
        .numberOfTaps(2)
        .maxDuration(250);

    case 'longPress':
      return Gesture.LongPress()
        .minDuration(500);

    case 'pan':
      return Gesture.Pan()
        .minDistance(config.minDistance ?? 10);

    case 'pinch':
      return Gesture.Pinch();

    case 'rotation':
      return Gesture.Rotation();

    case 'fling':
      return Gesture.Fling()
        .direction(
          config.direction === 'up' ? Gesture.DIRECTION_UP :
          config.direction === 'down' ? Gesture.DIRECTION_DOWN :
          config.direction === 'left' ? Gesture.DIRECTION_LEFT :
          Gesture.DIRECTION_RIGHT
        );

    default:
      return Gesture.Tap();
  }
};

export const createComposedGesture = (
  gestures: GestureConfig[],
  type: 'simultaneous' | 'exclusive' | 'race' = 'simultaneous',
): RNGestureType => {
  const gestureObjects = gestures.map(createGesture);

  switch (type) {
    case 'simultaneous':
      return Gesture.Simultaneous(...gestureObjects);
    case 'exclusive':
      return Gesture.Exclusive(...gestureObjects);
    case 'race':
      return Gesture.Race(...gestureObjects);
    default:
      return gestureObjects[0];
  }
};
