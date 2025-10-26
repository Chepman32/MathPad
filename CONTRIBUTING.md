# Contributing to MathPad

Thank you for your interest in contributing to MathPad! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/MathPad.git
   cd MathPad
   ```
3. **Install dependencies**
   ```bash
   npm install
   cd ios && pod install && cd ..
   ```
4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📋 Development Guidelines

### Code Style

- **TypeScript**: Use strict type checking
- **Formatting**: Run `npm run lint` before committing
- **Naming**: Use camelCase for variables, PascalCase for components
- **Comments**: Add JSDoc comments for public APIs

### Component Guidelines

All components should:
- Use functional components with hooks
- Include TypeScript props interface
- Be theme-aware (use `useTheme` hook)
- Support accessibility (labels, roles, traits)
- Include animations where appropriate
- Be performance-optimized (React.memo, useMemo)

Example:
```typescript
interface MyComponentProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export const MyComponent: React.FC<MyComponentProps> = React.memo(({
  title,
  onPress,
  disabled = false,
}) => {
  const {colors, spacing} = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={title}
      accessibilityRole="button">
      <Text style={{color: colors.text}}>{title}</Text>
    </TouchableOpacity>
  );
});
```

### State Management

- Use Zustand for global state
- Use local state (useState) for component-specific state
- Use Immer middleware for immutable updates
- Keep state normalized and flat

### Animation Guidelines

- Use Reanimated 3 for all animations
- Run animations on UI thread (worklets)
- Use spring physics for natural motion
- Respect user's reduced motion preferences

### Performance Best Practices

- Virtualize long lists (FlashList/FlatList)
- Memoize expensive computations
- Lazy load screens and components
- Optimize images and assets
- Profile with React DevTools and Flipper

## 🧪 Testing

### Running Tests
```bash
npm test
```

### Writing Tests
- Write unit tests for utilities and services
- Write integration tests for complex features
- Test accessibility with screen readers
- Test on multiple iOS versions

## 📝 Commit Messages

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Test additions or changes
- `chore:` Build process or tooling changes

Example:
```
feat: add LaTeX export functionality

- Implement LaTeX document generation
- Add export button to equation detail screen
- Include solution steps in export
```

## 🔍 Pull Request Process

1. **Update documentation** if you've added/changed functionality
2. **Add tests** for new features
3. **Run linter** and fix any issues
4. **Test on device** - ensure it works on real iOS hardware
5. **Update CHANGELOG.md** with your changes
6. **Create PR** with clear description of changes

### PR Title Format
```
[TYPE] Brief description

TYPE can be: Feature, Fix, Refactor, Docs, Style, Perf, Test, Chore
```

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Tested on iOS device
- [ ] Tested with VoiceOver

## Screenshots/Videos
If applicable, add screenshots or videos

## Related Issues
Closes #123
```

## 🐛 Bug Reports

When filing a bug report, include:
- MathPad version
- iOS version
- Device model
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos if possible
- Console logs/errors

## 💡 Feature Requests

When requesting a feature:
- Check existing issues/PRs first
- Describe the problem you're trying to solve
- Provide use cases
- Suggest potential implementation (optional)

## 📚 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on what's best for the project
- Show empathy towards other contributors

## 🎯 Priority Areas

We especially welcome contributions in:
- Improving handwriting recognition accuracy
- Adding new math operations (matrices, calculus, etc.)
- Performance optimizations
- Accessibility improvements
- Android support
- Internationalization (i18n)
- Documentation and tutorials

## 📞 Questions?

- Open an issue for general questions
- Join our community discussions
- Email: dev@mathpad.app

Thank you for contributing! 🎉
