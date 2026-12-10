import { Platform, useColorScheme } from 'react-native';
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export type Theme = {
  dark: boolean;
  colors: {
    background: string;
    card: string;
    text: string;
    textMuted: string;
    primary: string;
    onPrimary: string;
    border: string;
    error: string;
  };
  fontSizes: {
    small: number;
    body: number;
    title: number;
    display: number;
  };
  fontFamily: string;
};


const fontFamily = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif-medium',
  default: 'Trebuchet MS, Verdana, sans-serif',
});

// One scale of sizes, shared by both themes.
const fontSizes = {
  small: 14,
  body: 17,
  title: 24,
  display: 56,
};

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#EAF2FB',
    card: '#FFFFFF',
    text: '#12263A',
    textMuted: '#4A6076',
    primary: '#1565C0',
    onPrimary: '#FFFFFF',
    border: '#C5D5E6',
    error: '#B3261E',
  },
  fontSizes,
  fontFamily,
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#0E1621',
    card: '#182433',
    text: '#EAF1F8',
    textMuted: '#9FB3C8',
    primary: '#64B5F6',
    onPrimary: '#0E1621',
    border: '#2B3C50',
    error: '#FF8A80',
  },
  fontSizes,
  fontFamily,
};



type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  toggleTheme: () => {},
});

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const scheme = useColorScheme();

  const [isDark, setIsDark] = useState<boolean | null>(null);

  const dark = isDark ?? (scheme === 'dark');

  const toggleTheme = () => {
    setIsDark(!dark);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme: dark ? darkTheme : lightTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  return useContext(ThemeContext).theme;
}

export function useToggleTheme() {
  return useContext(ThemeContext).toggleTheme;
}
