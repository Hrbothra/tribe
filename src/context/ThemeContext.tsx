import { createContext, useContext, useEffect, useState } from 'react';
import { baseTheme } from '../themes/baseTheme';

export type Theme = typeof baseTheme;

export const ThemeContext = createContext<{
  theme: Theme | null;
  setTheme: (theme: Theme) => void;
} | null>(null);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme | null>(baseTheme);

  useEffect(() => {
    if (theme) {
      Object.entries(theme.colors).forEach(([key, value]) => {
        document.documentElement.style.setProperty(`--${key}`, value as string);
      });
      document.documentElement.style.setProperty('--font-heading', theme.typography.headingFont);
      document.documentElement.style.setProperty('--font-body', theme.typography.bodyFont);
      document.documentElement.style.setProperty('--letter-spacing', theme.typography.letterSpacing);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
