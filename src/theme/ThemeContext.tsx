import React, {createContext, useContext, useEffect, useState} from 'react';
import {useColorScheme} from 'react-native';
import {ColorTokens, ThemeMode} from '@/types';
import {lightColors, darkColors, spacing, typography} from './tokens';
import {MMKV} from 'react-native-mmkv';

const storage = new MMKV();
const THEME_KEY = 'theme_mode';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ColorTokens;
  spacing: typeof spacing;
  typography: typeof typography;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(() => {
    const stored = storage.getString(THEME_KEY);
    return (stored as ThemeMode) || systemColorScheme || 'light';
  });

  const colors = mode === 'dark' ? darkColors : lightColors;

  useEffect(() => {
    storage.set(THEME_KEY, mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (newMode: ThemeMode) => {
    setMode(newMode);
  };

  const value: ThemeContextValue = {
    mode,
    colors,
    spacing,
    typography,
    toggleTheme,
    setTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
