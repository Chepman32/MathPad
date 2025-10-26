import React, {useMemo} from 'react';
import {StyleSheet, View, Dimensions} from 'react-native';
import {Canvas, Path, Group, Line, Text as SkiaText, Skia} from '@shopify/react-native-skia';
import {GraphData} from '@/types';
import {useTheme} from '@/theme/ThemeContext';
import {MathSolver} from '@/services/mathSolver';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const GRAPH_SIZE = SCREEN_WIDTH - 32;
const PADDING = 40;

interface GraphRendererProps {
  expression: string;
  domain?: [number, number];
  range?: [number, number];
}

export const GraphRenderer: React.FC<GraphRendererProps> = ({
  expression,
  domain = [-10, 10],
  range = [-10, 10],
}) => {
  const {colors} = useTheme();

  const points = useMemo(() => {
    return MathSolver.evaluateFunction(expression, 'x', domain[0], domain[1], 0.1);
  }, [expression, domain]);

  const scaleX = (x: number) => {
    const [minX, maxX] = domain;
    return ((x - minX) / (maxX - minX)) * (GRAPH_SIZE - 2 * PADDING) + PADDING;
  };

  const scaleY = (y: number) => {
    const [minY, maxY] = range;
    return GRAPH_SIZE - PADDING - ((y - minY) / (maxY - minY)) * (GRAPH_SIZE - 2 * PADDING);
  };

  const graphPath = useMemo(() => {
    if (points.length === 0) return Skia.Path.Make();

    const path = Skia.Path.Make();
    const firstPoint = points[0];
    path.moveTo(scaleX(firstPoint.x), scaleY(firstPoint.y));

    for (let i = 1; i < points.length; i++) {
      const point = points[i];
      if (isFinite(point.y) && Math.abs(point.y) < 1000) {
        path.lineTo(scaleX(point.x), scaleY(point.y));
      }
    }

    return path;
  }, [points]);

  const gridLines = useMemo(() => {
    const lines: Array<{x1: number; y1: number; x2: number; y2: number}> = [];

    // Vertical grid lines
    for (let x = domain[0]; x <= domain[1]; x++) {
      const screenX = scaleX(x);
      lines.push({
        x1: screenX,
        y1: PADDING,
        x2: screenX,
        y2: GRAPH_SIZE - PADDING,
      });
    }

    // Horizontal grid lines
    for (let y = range[0]; y <= range[1]; y++) {
      const screenY = scaleY(y);
      lines.push({
        x1: PADDING,
        y1: screenY,
        x2: GRAPH_SIZE - PADDING,
        y2: screenY,
      });
    }

    return lines;
  }, [domain, range]);

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas}>
        <Group>
          {/* Grid */}
          {gridLines.map((line, index) => (
            <Line
              key={`grid-${index}`}
              p1={{x: line.x1, y: line.y1}}
              p2={{x: line.x2, y: line.y2}}
              color={colors.borderLight}
              strokeWidth={1}
            />
          ))}

          {/* Axes */}
          <Line
            p1={{x: PADDING, y: scaleY(0)}}
            p2={{x: GRAPH_SIZE - PADDING, y: scaleY(0)}}
            color={colors.text}
            strokeWidth={2}
          />
          <Line
            p1={{x: scaleX(0), y: PADDING}}
            p2={{x: scaleX(0), y: GRAPH_SIZE - PADDING}}
            color={colors.text}
            strokeWidth={2}
          />

          {/* Function plot */}
          <Path
            path={graphPath}
            color={colors.primary}
            style="stroke"
            strokeWidth={3}
            strokeCap="round"
            strokeJoin="round"
          />
        </Group>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: GRAPH_SIZE,
    height: GRAPH_SIZE,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  canvas: {
    flex: 1,
  },
});
