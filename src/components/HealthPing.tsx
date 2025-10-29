'use client';
import { API_URL } from '@/lib/api/baseApi';
import { useEffect } from 'react';

export default function HealthPing() {
  useEffect(() => {
    const BACKEND_URL = API_URL;
    const HEALTH_URL = BACKEND_URL.replace(/\/api$/, '') + '/health';
    const fetchHealth = () => {
      fetch(HEALTH_URL).catch(() => {});
    };
    fetchHealth();
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);
  return null;
}
