'use client';

import { useEffect } from 'react';

export default function Offline() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(error => {
        console.error('Could not register offline caching.', error);
      });
    }
  }, []);

  return null;
}
