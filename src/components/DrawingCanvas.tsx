import React, {useCallback} from 'react';
import {StyleSheet, View, Dimensions} from 'react-native';
import {Canvas, Path, Skia, TouchInfo, useTouchHandler} from '@shopify/react-native-skia';
import Animated, {useSharedValue} from 'react-native-reanimated';
import {useEditorStore} from '@/store';
import {Stroke, Point} from '@/types';
import {useTheme} from '@/theme/ThemeContext';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const DrawingCanvas: React.FC = () => {
  const {colors} = useTheme();
  const {currentStrokes, addStroke, updateStroke, strokeWidth, strokeColor, isDrawing} =
    useEditorStore();

  const currentPath = useSharedValue<string>('');
  const currentStrokeId = useSharedValue<string>('');

  const onDrawingStart = useCallback(
    (touchInfo: TouchInfo) => {
      const strokeId = `stroke-${Date.now()}`;
      currentStrokeId.value = strokeId;

      const point: Point = {
        x: touchInfo.x,
        y: touchInfo.y,
        pressure: touchInfo.force,
        timestamp: Date.now(),
      };

      const newStroke: Stroke = {
        id: strokeId,
        points: [point],
        color: strokeColor,
        width: strokeWidth,
        timestamp: Date.now(),
      };

      addStroke(newStroke);

      const path = Skia.Path.Make();
      path.moveTo(touchInfo.x, touchInfo.y);
      currentPath.value = path.toSVGString();
    },
    [addStroke, strokeColor, strokeWidth],
  );

  const onDrawingActive = useCallback(
    (touchInfo: TouchInfo) => {
      const point: Point = {
        x: touchInfo.x,
        y: touchInfo.y,
        pressure: touchInfo.force,
        timestamp: Date.now(),
      };

      // Update the current stroke
      const stroke = currentStrokes.find(s => s.id === currentStrokeId.value);
      if (stroke) {
        const updatedPoints = [...stroke.points, point];
        updateStroke(currentStrokeId.value, updatedPoints);

        const path = Skia.Path.Make();
        path.moveTo(updatedPoints[0].x, updatedPoints[0].y);
        for (let i = 1; i < updatedPoints.length; i++) {
          path.lineTo(updatedPoints[i].x, updatedPoints[i].y);
        }
        currentPath.value = path.toSVGString();
      }
    },
    [currentStrokes, updateStroke],
  );

  const onDrawingEnd = useCallback(() => {
    currentPath.value = '';
    currentStrokeId.value = '';
  }, []);

  const touchHandler = useTouchHandler({
    onStart: onDrawingStart,
    onActive: onDrawingActive,
    onEnd: onDrawingEnd,
  });

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas} onTouch={touchHandler}>
        {/* Render all strokes */}
        {currentStrokes.map(stroke => {
          const path = Skia.Path.Make();
          if (stroke.points.length > 0) {
            path.moveTo(stroke.points[0].x, stroke.points[0].y);
            for (let i = 1; i < stroke.points.length; i++) {
              path.lineTo(stroke.points[i].x, stroke.points[i].y);
            }
          }

          return (
            <Path
              key={stroke.id}
              path={path}
              color={stroke.color}
              style="stroke"
              strokeWidth={stroke.width}
              strokeCap="round"
              strokeJoin="round"
            />
          );
        })}
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  canvas: {
    flex: 1,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.7,
  },
});
