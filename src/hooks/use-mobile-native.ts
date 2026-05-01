import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { haptics } from '../lib/haptics';

/**
 * Hook to handle mobile-specific native features like deep linking simulation,
 * global haptic feedback on navigation, and orientation changes.
 */
export function useMobileNative() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // 1. Navigation Haptics
    haptics.light();

    // 2. Deep Linking Simulation
    const handleDeepLink = (e: MessageEvent) => {
      if (e.data?.type === 'DEEP_LINK') {
        const path = e.data.path;
        if (path) navigate(path);
      }
    };

    window.addEventListener('message', handleDeepLink);

    // 3. Orientation Change Handling (Haptics)
    const handleOrientation = () => {
      haptics.medium();
    };

    window.addEventListener('orientationchange', handleOrientation);

    return () => {
      window.removeEventListener('message', handleDeepLink);
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, [location.pathname]);

  return {
    isPWA: window.matchMedia('(display-mode: standalone)').matches,
    platform: /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop'
  };
}
