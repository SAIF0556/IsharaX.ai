import React, { createContext, useContext, useMemo } from 'react';
import { calmPalette, highContrastPalette, type Palette } from '@/design/tokens';
import { useSession } from '@/app/session';

export interface Theme {
  colors: Palette;
  highContrast: boolean;
}

const ThemeContext = createContext<Theme>({ colors: calmPalette, highContrast: false });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const highContrast = useSession(s => s.highContrast);
  const theme = useMemo<Theme>(
    () => ({ colors: highContrast ? highContrastPalette : calmPalette, highContrast }),
    [highContrast],
  );
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
