import { useState, useEffect } from 'react';

export interface ConnectivityState {
  isOnline: boolean;
  isLowBandwidth: boolean;
  effectiveType: '2g' | '3g' | '4g' | 'slow-2g' | 'unknown';
  saveData: boolean;
}

export function useConnectivity() {
  const [state, setState] = useState<ConnectivityState>({
    isOnline: navigator.onLine,
    isLowBandwidth: false,
    effectiveType: 'unknown',
    saveData: false,
  });

  useEffect(() => {
    const updateStatus = () => {
      const conn = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      
      const isLowBandwidth = conn 
        ? (conn.saveData || ['slow-2g', '2g', '3g'].includes(conn.effectiveType))
        : false;

      setState({
        isOnline: navigator.onLine,
        isLowBandwidth,
        effectiveType: conn?.effectiveType || 'unknown',
        saveData: conn?.saveData || false,
      });
    };

    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    
    const conn = (navigator as any).connection;
    if (conn) {
      conn.addEventListener('change', updateStatus);
    }

    updateStatus();

    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
      if (conn) {
        conn.removeEventListener('change', updateStatus);
      }
    };
  }, []);

  return state;
}
