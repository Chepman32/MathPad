import React, {useState, useEffect} from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {ThemeProvider, useTheme} from '@/theme/ThemeContext';
import {AppNavigator} from '@/navigation/AppNavigator';
import {SplashScreen} from '@/screens/SplashScreen';
import {useAppStore} from '@/store';

const AppContent: React.FC = () => {
  const {colors, mode} = useTheme();
  const [showSplash, setShowSplash] = useState(true);
  const {isOnboarded} = useAppStore();

  useEffect(() => {
    // Initialize app
    const initialize = async () => {
      // Load user preferences
      // Initialize database
      // Set up any required services
    };

    initialize();
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <AppNavigator />
    </GestureHandlerRootView>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
