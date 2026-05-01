import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { db } from '@/src/lib/db';
import { useTranslation } from 'react-i18next';

interface AccessibilitySettings {
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  highContrast: boolean;
  reducedMotion: boolean;
  simplifiedMode: boolean;
  voiceEnabled: boolean;
  readingMode: boolean;
}

interface AccessibilityContextType extends AccessibilitySettings {
  setFontSize: (size: AccessibilitySettings['fontSize']) => void;
  setHighContrast: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  setSimplifiedMode: (enabled: boolean) => void;
  setVoiceEnabled: (enabled: boolean) => void;
  setReadingMode: (enabled: boolean) => void;
  toggleHighContrast: () => void;
}

const defaultSettings: AccessibilitySettings = {
  fontSize: 'medium',
  highContrast: false,
  reducedMotion: false,
  simplifiedMode: false,
  voiceEnabled: false,
  readingMode: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);
  const { i18n } = useTranslation();

  // Load from DB on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = await db.accessibilitySettings.get('user_prefs');
        if (stored) {
          setSettings(stored.settings);
        }
      } catch (error) {
        console.error('Failed to load accessibility settings:', error);
      }
    };
    loadSettings();
  }, []);

  // Save to DB on change
  useEffect(() => {
    const saveSettings = async () => {
      try {
        await db.accessibilitySettings.put({ id: 'user_prefs', settings });
      } catch (error) {
        console.error('Failed to save accessibility settings:', error);
      }
    };
    saveSettings();

    // Apply global classes
    const root = document.documentElement;
    
    // Font Size
    root.classList.remove('text-small', 'text-medium', 'text-large', 'text-extra-large');
    root.classList.add(`text-${settings.fontSize}`);

    // High Contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Reduced Motion
    if (settings.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
  }, [settings]);

  const updateSetting = <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const value: AccessibilityContextType = {
    ...settings,
    setFontSize: (size) => updateSetting('fontSize', size),
    setHighContrast: (enabled) => updateSetting('highContrast', enabled),
    setReducedMotion: (enabled) => updateSetting('reducedMotion', enabled),
    setSimplifiedMode: (enabled) => updateSetting('simplifiedMode', enabled),
    setVoiceEnabled: (enabled) => updateSetting('voiceEnabled', enabled),
    setReadingMode: (enabled) => updateSetting('readingMode', enabled),
    toggleHighContrast: () => updateSetting('highContrast', !settings.highContrast),
  };

  return (
    <AccessibilityContext.Provider value={value}>
      <div className={`accessibility-root ${settings.highContrast ? 'dark' : ''} direction-${i18n.dir()}`}>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
