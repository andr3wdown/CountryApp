import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import type { CountryInfo } from './hooks/interfaces';

interface CountryContextType {
  countries: CountryInfo[];
  error: string | null;
}

const CountryContext = createContext<CountryContextType>({
  countries: [],
  error: null,
});

export const CountryProvider: React.FC<{ children: React.ReactNode, countryInfo: () => Promise<CountryInfo[]> }> = ({ 
  children, 
  countryInfo 
}) => {
  const [countries, setCountries] = useState<CountryInfo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const hasFetchedRef = useRef(false);
  useEffect(() => {
    if (hasFetchedRef.current) {
      return;
    }
        
    hasFetchedRef.current = true;
    
    const fetchData = async () => {
        try {
            const data: CountryInfo[] = await countryInfo();
            setCountries(data);
            setError(null);
            
        } catch (err) {
            console.error("API call failed:", err);
            setError("Failed to load country data.");
        }
    };
    fetchData();
  }, [countryInfo]);

  return (
    <CountryContext.Provider value={{ countries, error }}>
      {children}
    </CountryContext.Provider>
  );
};

export const useCountries = () => {
  return useContext(CountryContext);
};