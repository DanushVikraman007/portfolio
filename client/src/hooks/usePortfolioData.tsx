import { useState, useEffect } from 'react';
import { PortfolioData } from '@/types/portfolio';

export function usePortfolioData() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    // Load from localStorage if available, otherwise provide empty structure
    const saved = localStorage.getItem('portfolioData');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // Will be loaded via fetch in useEffect
        return {
          name: '',
          contact: { phone: '', email: '', linkedin: '', github: '' },
          summary: '',
          education: [],
          projects: [],
          skills: { technical: [], languages: [], tools: [] },
          certifications: [],
          extracurricular: []
        } as PortfolioData;
      }
    }
    // Will be loaded via fetch in useEffect
    return {
      name: '',
      contact: { phone: '', email: '', linkedin: '', github: '' },
      summary: '',
      education: [],
      projects: [],
      skills: { technical: [], languages: [], tools: [] },
      certifications: [],
      extracurricular: []
    } as PortfolioData;
  });

  // Fetch initial data from public/data.json if not in localStorage
  useEffect(() => {
    const loadInitialData = async () => {
      const saved = localStorage.getItem('portfolioData');
      console.log('Saved data in localStorage:', saved);
      if (!saved) {
        try {
          console.log('Fetching data from /data.json');
          const response = await fetch('/data.json');
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          console.log('Loaded data from JSON:', data);
          setPortfolioData(data);
        } catch (error) {
          console.error('Failed to load portfolio data:', error);
        }
      }
    };
    loadInitialData();
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (portfolioData.name) { // Only save if we have actual data
      localStorage.setItem('portfolioData', JSON.stringify(portfolioData));
    }
  }, [portfolioData]);

  const updatePortfolioData = (newData: Partial<PortfolioData>) => {
    setPortfolioData(prev => ({ ...prev, ...newData }));
  };

  const resetToOriginal = async () => {
    try {
      const response = await fetch('/data.json');
      const data = await response.json();
      setPortfolioData(data);
      localStorage.removeItem('portfolioData');
    } catch (error) {
      console.error('Failed to reset portfolio data:', error);
    }
  };

  return {
    portfolioData,
    updatePortfolioData,
    resetToOriginal
  };
}
