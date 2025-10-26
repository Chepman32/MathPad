// Core type definitions for MathPad

export type ThemeMode = 'light' | 'dark';

export interface ColorTokens {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  error: string;
  success: string;
  warning: string;
  info: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  border: string;
  borderLight: string;
  shadow: string;
  overlay: string;
  accent1: string;
  accent2: string;
}

export interface SpacingTokens {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface Typography {
  largeTitle: TextStyle;
  title1: TextStyle;
  title2: TextStyle;
  title3: TextStyle;
  headline: TextStyle;
  body: TextStyle;
  bodyBold: TextStyle;
  callout: TextStyle;
  subhead: TextStyle;
  footnote: TextStyle;
  caption1: TextStyle;
  caption2: TextStyle;
}

export interface TextStyle {
  fontSize: number;
  lineHeight: number;
  fontWeight: '300' | '400' | '500' | '600' | '700' | '800' | '900';
  letterSpacing?: number;
}

// Equation & Math Types
export interface Equation {
  id: string;
  expression: string;
  rawStrokes: Stroke[];
  recognizedLatex: string;
  solution?: SolutionStep[];
  graph?: GraphData;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  isFavorite: boolean;
  categoryId?: string;
}

export interface Stroke {
  id: string;
  points: Point[];
  color: string;
  width: number;
  timestamp: number;
}

export interface Point {
  x: number;
  y: number;
  pressure?: number;
  timestamp?: number;
}

export interface SolutionStep {
  id: string;
  expression: string;
  explanation: string;
  latex: string;
  stepNumber: number;
}

export interface GraphData {
  type: '2d' | '3d' | 'polar';
  function: string;
  domain: [number, number];
  range: [number, number];
  points?: Point[];
  color: string;
}

// Session & History
export interface Session {
  id: string;
  title: string;
  equations: string[]; // equation IDs
  createdAt: Date;
  updatedAt: Date;
  thumbnail?: string;
}

// User Preferences
export interface UserPreferences {
  theme: ThemeMode;
  hapticEnabled: boolean;
  soundEnabled: boolean;
  autoSolve: boolean;
  showSteps: boolean;
  recognitionSensitivity: number;
  strokeWidth: number;
  strokeColor: string;
  gridEnabled: boolean;
  snapToGrid: boolean;
  notificationsEnabled: boolean;
  proUnlocked: boolean;
}

// IAP Types
export interface IAPProduct {
  id: string;
  type: 'subscription' | 'consumable' | 'non-consumable';
  title: string;
  description: string;
  price: string;
  features: string[];
}

export interface Purchase {
  id: string;
  productId: string;
  purchaseDate: Date;
  expiryDate?: Date;
}

// Component Props Types
export interface ComponentBaseProps {
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export interface AnimatedComponentProps extends ComponentBaseProps {
  animationDelay?: number;
  animationDuration?: number;
  springConfig?: SpringConfig;
}

export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass?: number;
  overshootClamping?: boolean;
  restSpeedThreshold?: number;
  restDisplacementThreshold?: number;
}

// Gesture Types
export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pan'
  | 'pinch'
  | 'rotation'
  | 'swipe'
  | 'fling';

export interface GestureConfig {
  type: GestureType;
  minPointers?: number;
  maxPointers?: number;
  minDistance?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  failOffsetX?: number;
  failOffsetY?: number;
}

// Navigation Types
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: undefined;
  Editor: {equationId?: string};
  EquationDetail: {equationId: string};
  Settings: undefined;
  Paywall: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Library: undefined;
  Explore: undefined;
  Profile: undefined;
};

// Export Types
export type ExportFormat = 'pdf' | 'png' | 'latex' | 'text' | 'mathml';

export interface ExportOptions {
  format: ExportFormat;
  includeSteps: boolean;
  includeGraph: boolean;
  quality?: 'low' | 'medium' | 'high';
  pageSize?: 'letter' | 'a4' | 'custom';
}
