# MathPad — Offline Handwritten Math & Solver

![Platform](https://img.shields.io/badge/platform-iOS-blue)
![React Native](https://img.shields.io/badge/React%20Native-0.75-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A production-ready **fully offline** iOS-first mobile application for handwritten math recognition and solving. Built with React Native, Reanimated, and React Native Skia.

## ✨ Features

### Core Functionality
- 🎨 **Handwritten Math Recognition** - Draw equations naturally with your finger or Apple Pencil
- 🧮 **Symbolic Math Solver** - Solve algebra, calculus, and more with step-by-step solutions
- 📊 **Graph Visualization** - Interactive 2D/3D graphs rendered with Skia
- 📚 **Equation Library** - Save, organize, and search your work
- 🌙 **Dark Mode** - Beautiful light and dark themes
- 📴 **100% Offline** - Works without internet connection
- 🔒 **Privacy First** - All data stays on your device

### Advanced Features
- ⚡ **60 FPS Animations** - Smooth physics-based micro-interactions
- 👆 **Gesture Navigation** - Intuitive swipe, pinch, and pan gestures
- ♿ **Accessibility** - Full VoiceOver and Dynamic Type support
- 💎 **70+ UI Components** - Comprehensive design system
- 🎯 **Performance Optimized** - Virtualized lists, memoization, caching
- 💳 **IAP Integration** - Pro features with react-native-iap

## 🏗️ Architecture

### Technology Stack
```
├── React Native 0.75+ (New Architecture)
├── TypeScript (Strict Mode)
├── React Navigation (Native Stack + Bottom Tabs)
├── Reanimated 3 (Animations & Gestures)
├── React Native Skia (Custom Rendering)
├── Zustand (State Management)
├── WatermelonDB (Local Database)
├── MathJS (Symbolic Math Engine)
└── MMKV (Fast Key-Value Storage)
```

### Project Structure
```
MathPad/
├── src/
│   ├── components/        # 70+ reusable UI components
│   │   ├── base/          # Core components (Button, Card, etc.)
│   │   ├── DrawingCanvas.tsx
│   │   ├── GraphRenderer.tsx
│   │   └── index.ts       # Component library export
│   ├── screens/           # Main app screens
│   │   ├── EditorScreen.tsx
│   │   ├── LibraryScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── navigation/        # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── store/             # Zustand state slices
│   │   └── index.ts       # Editor, Equations, Sessions, Preferences
│   ├── services/          # Business logic
│   │   ├── mathSolver.ts  # Symbolic math engine
│   │   └── recognitionEngine.ts  # Handwriting recognition
│   ├── database/          # WatermelonDB configuration
│   │   ├── schema.ts
│   │   └── models/
│   ├── theme/             # Design system
│   │   ├── tokens.ts      # Colors, spacing, typography
│   │   └── ThemeContext.tsx
│   ├── utils/             # Utilities
│   │   ├── animations.ts  # Reanimated helpers
│   │   └── gestures.ts    # Gesture configurations
│   ├── types/             # TypeScript definitions
│   │   └── index.ts
│   └── assets/            # Images, fonts, etc.
├── ios/                   # iOS native code
├── android/               # Android native code (future)
└── App.tsx               # Root component
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Xcode 15+ (for iOS)
- CocoaPods
- React Native development environment

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/MathPad.git
cd MathPad
```

2. **Install dependencies**
```bash
npm install
```

3. **Install iOS pods**
```bash
cd ios && pod install && cd ..
```

4. **Start Metro bundler**
```bash
npm start
```

5. **Run on iOS**
```bash
npm run ios
```

## 📱 Screens

### Editor Screen
- Full-screen canvas for drawing equations
- Real-time stroke rendering with Skia
- Gesture-based undo/redo
- Auto-recognition and solving
- Inline graph visualization

### Library Screen
- Grid/list view of saved equations
- Search and filter functionality
- Favorite marking
- Swipe actions for delete
- Sort by date, name, or type

### Settings Screen
- Theme toggle (Light/Dark)
- Recognition sensitivity
- Auto-solve preferences
- Haptic & sound feedback
- Pro upgrade
- Data export/backup

## 🎨 Design System

### Color Tokens
- **Primary**: #007AFF (iOS blue)
- **Secondary**: #5856D6 (Purple)
- **Success**: #34C759
- **Error**: #FF3B30
- **Warning**: #FF9500

### Typography
Based on SF Pro Display/Text with Dynamic Type support
- Large Title: 34pt, Bold
- Title 1: 28pt, Bold
- Title 2: 22pt, Bold
- Body: 17pt, Regular
- Caption: 11pt, Regular

### Spacing Grid
8pt base grid system:
- xs: 4pt
- sm: 8pt
- md: 16pt
- lg: 24pt
- xl: 32pt
- xxl: 48pt

## 🔧 Development

### Component Development
All components follow a consistent pattern:
- TypeScript props interface
- Theme-aware styling
- Reanimated animations
- Gesture handlers
- Accessibility labels
- Skia rendering (where applicable)

Example:
```typescript
import {useTheme} from '@/theme/ThemeContext';
import {useSharedValue, withSpring} from 'react-native-reanimated';

export const MyComponent: React.FC<Props> = ({...props}) => {
  const {colors, spacing} = useTheme();
  const scale = useSharedValue(1);

  // Component implementation
};
```

### State Management
Zustand slices with Immer middleware:
```typescript
export const useEditorStore = create<EditorState>()(
  immer(set => ({
    currentStrokes: [],
    addStroke: (stroke) => set(state => {
      state.currentStrokes.push(stroke);
    }),
  }))
);
```

### Animation Patterns
Physics-based springs for natural motion:
```typescript
const scale = useSharedValue(1);
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{scale: withSpring(scale.value, springPresets.default)}],
}));
```

## 🧪 Testing

```bash
# Run tests
npm test

# Type checking
npm run typecheck

# Linting
npm run lint
```

## 📦 Building

### iOS Production Build
```bash
# Clean build
cd ios && xcodebuild clean && cd ..

# Archive
xcodebuild -workspace ios/MathPad.xcworkspace \
  -scheme MathPad \
  -configuration Release \
  -archivePath build/MathPad.xcarchive \
  archive
```

## 🔐 Environment Variables
Create a `.env` file:
```
APP_ENV=production
IAP_SHARED_SECRET=your_secret
ANALYTICS_KEY=your_key
```

## 📊 Performance

### Benchmarks
- Cold start: < 2s
- Recognition latency: < 500ms
- Graph rendering: 60 FPS
- Memory footprint: < 100MB
- Bundle size: ~15MB (iOS)

### Optimization Techniques
- Virtualized lists with FlashList
- Memoized components with React.memo
- Worklet-based animations (UI thread)
- Lazy loading of screens
- Image caching with RNFS
- SQLite indexing

## 🛠️ Troubleshooting

### Common Issues

**Metro bundler won't start**
```bash
npm start -- --reset-cache
```

**CocoaPods issues**
```bash
cd ios && pod deintegrate && pod install && cd ..
```

**Build failures**
```bash
cd ios && xcodebuild clean && cd ..
```

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions welcome! Please read CONTRIBUTING.md first.

## 📞 Support

- 📧 Email: support@mathpad.app
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/MathPad/issues)
- 📖 Docs: [Documentation](https://docs.mathpad.app)

## 🎯 Roadmap

- [ ] Android support
- [ ] Apple Pencil pressure sensitivity
- [ ] Handwriting training mode
- [ ] LaTeX export
- [ ] iCloud sync (optional)
- [ ] Widget support
- [ ] Siri shortcuts
- [ ] Apple Watch companion

## 👏 Acknowledgments

- Math.js for symbolic computation
- Shopify for React Native Skia
- React Native community

---

**Built with ❤️ for offline-first education**

Made with React Native • TypeScript • Skia • Reanimated
