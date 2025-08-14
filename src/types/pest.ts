export interface Pest {
  id: string;
  name: string;
  scientificName: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  symptoms: string[];
  treatments: {
    immediate: string[];
    chemical: {
      pesticide: string;
      dosage: string;
      safetyPeriod: string;
      cost: string;
    }[];
    organic: string[];
    followUp: string[];
  };
  images: string[];
}

export interface DetectionResult {
  id: string;
  pest: Pest;
  confidence: number;
  timestamp: Date;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  image: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  conditions: string;
  riskLevel: 'low' | 'medium' | 'high';
  alerts: string[];
}

export interface FarmStats {
  totalDetections: number;
  pestsDetected: number;
  healthScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  lastDetection: Date | null;
}

export interface Farmer {
  id: string;
  name: string;
  phone: string;
  location: string;
  farmSize: number;
  crops: string[];
  registrationDate: Date;
  whatsappEnabled: boolean;
  preferredLanguage: string;
}

export interface WhatsAppAlert {
  id: string;
  farmerId: string;
  message: string;
  type: 'detection' | 'treatment' | 'weather' | 'manual';
  timestamp: Date;
  sent: boolean;
}