'use client';

import { useEffect } from 'react';

export const CacheProvider: React.FC = () => {
  useEffect(() => {
    // Only register service worker in browser environment
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      const registerSW = () => {
        navigator.serviceWorker
          .register('/sw.js', { scope: '/' })
          .then((registration) => {
            // Check for updates periodically
            registration.update();
          })
          .catch((err) => {
            console.warn('[CacheProvider] SW registration error:', err);
          });
      };

      // Defer registration until after the page finishes initial load to not impact First Contentful Paint
      if (document.readyState === 'complete') {
        registerSW();
      } else {
        window.addEventListener('load', registerSW);
        return () => window.removeEventListener('load', registerSW);
      }
    }
  }, []);

  return null;
};
