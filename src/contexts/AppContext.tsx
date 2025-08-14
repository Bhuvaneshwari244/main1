import React, { createContext, useContext, useState, useEffect } from 'react';
import { DetectionResult, FarmStats, WeatherData, Farmer, WhatsAppAlert } from '../types/pest';

interface AppContextType {
  // Detection State
  detectionResults: DetectionResult[];
  currentDetection: DetectionResult | null;
  setDetectionResults: (results: DetectionResult[]) => void;
  setCurrentDetection: (result: DetectionResult | null) => void;
  addDetectionResult: (result: DetectionResult) => void;
  
  // Farm Stats
  farmStats: FarmStats;
  setFarmStats: (stats: FarmStats) => void;
  
  // Weather Data
  weatherData: WeatherData | null;
  setWeatherData: (data: WeatherData) => void;
  
  // Farmers & Alerts
  farmers: Farmer[];
  alerts: WhatsAppAlert[];
  addFarmer: (farmer: Farmer) => void;
  sendWhatsAppAlert: (farmerId: string, message: string, type?: 'detection' | 'treatment' | 'weather' | 'manual') => void;
  
  // Language
  currentLanguage: string;
  setCurrentLanguage: (lang: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load data from localStorage
  const [detectionResults, setDetectionResultsState] = useState<DetectionResult[]>(() => {
    const saved = localStorage.getItem('pestDetectionResults');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentDetection, setCurrentDetectionState] = useState<DetectionResult | null>(() => {
    const saved = localStorage.getItem('currentDetection');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [farmStats, setFarmStatsState] = useState<FarmStats>(() => {
    const saved = localStorage.getItem('farmStats');
    return saved ? JSON.parse(saved) : {
      totalDetections: 0,
      pestsDetected: 0,
      healthScore: 100,
      riskLevel: 'low' as const,
      lastDetection: null
    };
  });
  
  const [weatherData, setWeatherDataState] = useState<WeatherData | null>(null);
  
  const [farmers, setFarmersState] = useState<Farmer[]>(() => {
    const saved = localStorage.getItem('farmers');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [alerts, setAlertsState] = useState<WhatsAppAlert[]>(() => {
    const saved = localStorage.getItem('whatsappAlerts');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [currentLanguage, setCurrentLanguageState] = useState(() => {
    return localStorage.getItem('preferredLanguage') || 'en';
  });
  
  // Persist to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('pestDetectionResults', JSON.stringify(detectionResults));
  }, [detectionResults]);
  
  useEffect(() => {
    localStorage.setItem('currentDetection', JSON.stringify(currentDetection));
  }, [currentDetection]);
  
  useEffect(() => {
    localStorage.setItem('farmStats', JSON.stringify(farmStats));
  }, [farmStats]);
  
  useEffect(() => {
    localStorage.setItem('farmers', JSON.stringify(farmers));
  }, [farmers]);
  
  useEffect(() => {
    localStorage.setItem('whatsappAlerts', JSON.stringify(alerts));
  }, [alerts]);
  
  useEffect(() => {
    localStorage.setItem('preferredLanguage', currentLanguage);
  }, [currentLanguage]);
  
  const setDetectionResults = (results: DetectionResult[]) => {
    setDetectionResultsState(results);
  };
  
  const setCurrentDetection = (result: DetectionResult | null) => {
    setCurrentDetectionState(result);
  };
  
  const addDetectionResult = (result: DetectionResult) => {
    setDetectionResultsState(prev => [result, ...prev]);
    setCurrentDetectionState(result);
    
    // Update farm stats
    setFarmStatsState(prev => ({
      ...prev,
      totalDetections: prev.totalDetections + 1,
      pestsDetected: prev.pestsDetected + 1,
      lastDetection: new Date(),
      healthScore: Math.max(prev.healthScore - (result.severity === 'critical' ? 20 : result.severity === 'high' ? 15 : result.severity === 'medium' ? 10 : 5), 0),
      riskLevel: result.severity === 'critical' || result.severity === 'high' ? 'high' : result.severity === 'medium' ? 'medium' : 'low'
    }));
  };
  
  const setFarmStats = (stats: FarmStats) => {
    setFarmStatsState(stats);
  };
  
  const setWeatherData = (data: WeatherData) => {
    setWeatherDataState(data);
  };
  
  const addFarmer = (farmer: Farmer) => {
    setFarmersState(prev => [...prev, farmer]);
  };
  
  const sendWhatsAppAlert = (farmerId: string, message: string, type: 'detection' | 'treatment' | 'weather' | 'manual' = 'manual') => {
    const farmer = farmers.find(f => f.id === farmerId);
    if (!farmer || !farmer.whatsappEnabled) return;
    
    const alert: WhatsAppAlert = {
      id: Date.now().toString(),
      farmerId,
      message,
      type,
      timestamp: new Date(),
      sent: false
    };
    
    setAlertsState(prev => [alert, ...prev]);
    
    // Simulate WhatsApp API call
    setTimeout(() => {
      setAlertsState(prev => 
        prev.map(a => a.id === alert.id ? { ...a, sent: true } : a)
      );
    }, 1000);
    
    console.log(`WhatsApp alert sent to ${farmer.phone}: ${message}`);
  };
  
  const setCurrentLanguage = (lang: string) => {
    setCurrentLanguageState(lang);
  };
  
  return (
    <AppContext.Provider value={{
      detectionResults,
      currentDetection,
      setDetectionResults,
      setCurrentDetection,
      addDetectionResult,
      farmStats,
      setFarmStats,
      weatherData,
      setWeatherData,
      farmers,
      alerts,
      addFarmer,
      sendWhatsAppAlert,
      currentLanguage,
      setCurrentLanguage
    }}>
      {children}
    </AppContext.Provider>
  );
};