import {Stroke, Point} from '@/types';

/**
 * Handwritten Math Recognition Engine
 * This is a simplified implementation. In production, you'd integrate
 * a proper ML model like TensorFlow.js with a trained handwriting recognition model
 */
export class RecognitionEngine {
  private static symbols: Record<string, string> = {
    // Numbers
    '0': '0',
    '1': '1',
    '2': '2',
    '3': '3',
    '4': '4',
    '5': '5',
    '6': '6',
    '7': '7',
    '8': '8',
    '9': '9',
    // Operators
    '+': '+',
    '-': '-',
    '×': '*',
    '÷': '/',
    '=': '=',
    // Variables
    'x': 'x',
    'y': 'y',
    'z': 'z',
  };

  /**
   * Recognizes mathematical expression from strokes
   */
  static async recognize(strokes: Stroke[]): Promise<string> {
    if (strokes.length === 0) {
      return '';
    }

    // This is a placeholder implementation
    // In production, you would:
    // 1. Segment strokes into individual characters/symbols
    // 2. Extract features from each stroke group
    // 3. Run through a trained ML model (e.g., MNIST-like for math symbols)
    // 4. Apply grammar rules to ensure valid mathematical expressions
    // 5. Return the recognized expression

    // For demonstration, we'll use simple pattern matching
    const recognized = await this.segmentAndRecognize(strokes);
    return this.validateExpression(recognized);
  }

  /**
   * Segments strokes into characters and recognizes them
   */
  private static async segmentAndRecognize(strokes: Stroke[]): Promise<string> {
    // Simplified segmentation by spatial clustering
    const segments = this.segmentStrokes(strokes);
    const recognized: string[] = [];

    for (const segment of segments) {
      const symbol = await this.recognizeSymbol(segment);
      recognized.push(symbol);
    }

    return recognized.join('');
  }

  /**
   * Segments strokes into groups (individual characters)
   */
  private static segmentStrokes(strokes: Stroke[]): Stroke[][] {
    if (strokes.length === 0) return [];

    // Simple segmentation by horizontal spacing
    const segments: Stroke[][] = [];
    let currentSegment: Stroke[] = [strokes[0]];

    for (let i = 1; i < strokes.length; i++) {
      const prevStroke = strokes[i - 1];
      const currentStroke = strokes[i];

      const prevEnd = prevStroke.points[prevStroke.points.length - 1];
      const currentStart = currentStroke.points[0];

      // If strokes are close together, group them
      const distance = Math.hypot(
        currentStart.x - prevEnd.x,
        currentStart.y - prevEnd.y,
      );

      if (distance < 50) {
        // Threshold for grouping
        currentSegment.push(currentStroke);
      } else {
        segments.push(currentSegment);
        currentSegment = [currentStroke];
      }
    }

    segments.push(currentSegment);
    return segments;
  }

  /**
   * Recognizes a single symbol from stroke group
   */
  private static async recognizeSymbol(strokes: Stroke[]): Promise<string> {
    // Extract features
    const features = this.extractFeatures(strokes);

    // Simple pattern matching (placeholder for ML model)
    // In production, this would use a trained neural network
    if (features.isCircular && features.aspectRatio > 0.8) {
      return '0';
    }

    if (features.isVertical && features.straightness > 0.9) {
      return '1';
    }

    if (features.hasHorizontalLine) {
      if (features.curvature < 0.3) {
        return '-';
      }
    }

    if (features.hasCross) {
      return '+';
    }

    // Default fallback
    return 'x';
  }

  /**
   * Extracts features from stroke group for recognition
   */
  private static extractFeatures(strokes: Stroke[]) {
    const allPoints: Point[] = [];
    strokes.forEach(stroke => allPoints.push(...stroke.points));

    if (allPoints.length === 0) {
      return {
        isCircular: false,
        isVertical: false,
        hasHorizontalLine: false,
        hasCross: false,
        aspectRatio: 0,
        straightness: 0,
        curvature: 0,
      };
    }

    // Bounding box
    const minX = Math.min(...allPoints.map(p => p.x));
    const maxX = Math.max(...allPoints.map(p => p.x));
    const minY = Math.min(...allPoints.map(p => p.y));
    const maxY = Math.max(...allPoints.map(p => p.y));

    const width = maxX - minX;
    const height = maxY - minY;
    const aspectRatio = width > 0 ? height / width : 0;

    // Basic shape analysis
    const isVertical = aspectRatio > 2;
    const isHorizontal = aspectRatio < 0.5;
    const isCircular = Math.abs(aspectRatio - 1) < 0.3;

    // Calculate straightness (simplified)
    const straightness = this.calculateStraightness(allPoints);

    // Calculate curvature
    const curvature = this.calculateCurvature(allPoints);

    return {
      isCircular,
      isVertical,
      hasHorizontalLine: isHorizontal,
      hasCross: strokes.length >= 2,
      aspectRatio,
      straightness,
      curvature,
      width,
      height,
    };
  }

  /**
   * Calculate straightness of stroke (0 = curved, 1 = straight)
   */
  private static calculateStraightness(points: Point[]): number {
    if (points.length < 2) return 1;

    const start = points[0];
    const end = points[points.length - 1];
    const directDistance = Math.hypot(end.x - start.x, end.y - start.y);

    let pathLength = 0;
    for (let i = 1; i < points.length; i++) {
      pathLength += Math.hypot(
        points[i].x - points[i - 1].x,
        points[i].y - points[i - 1].y,
      );
    }

    return pathLength > 0 ? directDistance / pathLength : 1;
  }

  /**
   * Calculate curvature of stroke
   */
  private static calculateCurvature(points: Point[]): number {
    if (points.length < 3) return 0;

    let totalCurvature = 0;
    let count = 0;

    for (let i = 1; i < points.length - 1; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const next = points[i + 1];

      // Calculate angle between vectors
      const v1 = {x: curr.x - prev.x, y: curr.y - prev.y};
      const v2 = {x: next.x - curr.x, y: next.y - curr.y};

      const angle = Math.atan2(v2.y, v2.x) - Math.atan2(v1.y, v1.x);
      totalCurvature += Math.abs(angle);
      count++;
    }

    return count > 0 ? totalCurvature / count : 0;
  }

  /**
   * Validates and corrects the recognized expression
   */
  private static validateExpression(expression: string): string {
    // Apply mathematical grammar rules
    let validated = expression;

    // Remove consecutive operators
    validated = validated.replace(/([+\-*/]){2,}/g, '$1');

    // Ensure expression starts with valid character
    if (/^[+*/]/.test(validated)) {
      validated = validated.slice(1);
    }

    // Ensure expression ends with valid character
    if (/[+\-*/]$/.test(validated)) {
      validated = validated.slice(0, -1);
    }

    return validated || 'x';
  }

  /**
   * Converts expression to LaTeX
   */
  static toLatex(expression: string): string {
    return expression
      .replace(/\*/g, '\\times ')
      .replace(/\//g, '\\div ')
      .replace(/\^/g, '^{')
      .replace(/sqrt/g, '\\sqrt');
  }
}
