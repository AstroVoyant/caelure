import { useState, useEffect } from 'react';

interface GeoLocation {
  country: string | null;
  isIndia: boolean;
  loading: boolean;
}

export function useGeoLocation(): GeoLocation {
  const [country, setCountry] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const detectCountry = async () => {
      try {
        // Try to get timezone-based detection first (faster, no API call)
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (timezone.startsWith('Asia/Kolkata') || timezone.startsWith('Asia/Calcutta')) {
          setCountry('IN');
          setLoading(false);
          return;
        }
        
        // Fallback to free IP geolocation API
        const response = await fetch('https://ipapi.co/json/', { 
          signal: AbortSignal.timeout(3000) 
        });
        if (response.ok) {
          const data = await response.json();
          setCountry(data.country_code || null);
        }
      } catch (error) {
        // Default to non-India if detection fails
        console.log('Geo detection failed, defaulting to non-India');
        setCountry(null);
      } finally {
        setLoading(false);
      }
    };

    detectCountry();
  }, []);

  return {
    country,
    isIndia: country === 'IN',
    loading,
  };
}
