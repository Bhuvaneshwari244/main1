import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      detection: 'Pest Detection',
      dashboard: 'Dashboard',
      weather: 'Weather',
      about: 'About',
      register: 'Register',
      alerts: 'Alerts',
      
      // Common
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      save: 'Save',
      send: 'Send',
      back: 'Back',
      next: 'Next',
      
      // Home Page
      welcomeTitle: 'Smart Pest Detection for Modern Farmers',
      welcomeDescription: 'AI-powered pest identification and treatment recommendations for healthier crops',
      startDetection: 'Start Detection',
      viewDashboard: 'View Dashboard',
      
      // Detection
      pestDetection: 'Pest Detection',
      uploadImage: 'Upload Image',
      takePhoto: 'Take Photo',
      detectPest: 'Detect Pest',
      confidence: 'Confidence',
      severity: 'Severity',
      treatments: 'Treatments',
      immediate: 'Immediate Actions',
      chemical: 'Chemical Treatment',
      organic: 'Organic Treatment',
      followUp: 'Follow-up',
      
      // Registration
      farmerRegistration: 'Farmer Registration',
      fullName: 'Full Name',
      phoneNumber: 'Phone Number',
      location: 'Location',
      farmSize: 'Farm Size (acres)',
      crops: 'Crops Grown',
      enableWhatsApp: 'Enable WhatsApp Alerts',
      registerFarmer: 'Register Farmer',
      
      // Alerts
      whatsappAlerts: 'WhatsApp Alerts',
      sendAlert: 'Send Alert',
      alertMessage: 'Alert Message',
      selectFarmers: 'Select Farmers',
      alertHistory: 'Alert History',
      
      // Weather
      currentWeather: 'Current Weather',
      temperature: 'Temperature',
      humidity: 'Humidity',
      rainfall: 'Rainfall',
      windSpeed: 'Wind Speed',
      riskLevel: 'Risk Level',
      
      // Pest Names
      pestNames: {
        'aphis-craccivora': 'Groundnut Aphid',
        'bemisia-tabaci': 'Whitefly',
        'cicadella-viridis': 'Green Leafhopper',
        'gryllotalpa-africana': 'African Mole Cricket',
        'helicoverpa-armigera': 'Cotton Bollworm',
        'spodoptera-litura': 'Tobacco Cutworm'
      },
      
      // Severity Levels
      severityLevels: {
        low: 'Low',
        medium: 'Medium',
        high: 'High',
        critical: 'Critical'
      }
    }
  },
  es: {
    translation: {
      // Navigation
      home: 'Inicio',
      detection: 'Detección de Plagas',
      dashboard: 'Panel de Control',
      weather: 'Clima',
      about: 'Acerca de',
      register: 'Registrar',
      alerts: 'Alertas',
      
      // Common
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      cancel: 'Cancelar',
      save: 'Guardar',
      send: 'Enviar',
      back: 'Atrás',
      next: 'Siguiente',
      
      // Home Page
      welcomeTitle: 'Detección Inteligente de Plagas para Agricultores Modernos',
      welcomeDescription: 'Identificación de plagas con IA y recomendaciones de tratamiento para cultivos más saludables',
      startDetection: 'Iniciar Detección',
      viewDashboard: 'Ver Panel',
      
      // Detection
      pestDetection: 'Detección de Plagas',
      uploadImage: 'Subir Imagen',
      takePhoto: 'Tomar Foto',
      detectPest: 'Detectar Plaga',
      confidence: 'Confianza',
      severity: 'Severidad',
      treatments: 'Tratamientos',
      immediate: 'Acciones Inmediatas',
      chemical: 'Tratamiento Químico',
      organic: 'Tratamiento Orgánico',
      followUp: 'Seguimiento',
      
      // Registration
      farmerRegistration: 'Registro de Agricultor',
      fullName: 'Nombre Completo',
      phoneNumber: 'Número de Teléfono',
      location: 'Ubicación',
      farmSize: 'Tamaño de la Granja (acres)',
      crops: 'Cultivos Cultivados',
      enableWhatsApp: 'Habilitar Alertas de WhatsApp',
      registerFarmer: 'Registrar Agricultor',
      
      // Alerts
      whatsappAlerts: 'Alertas de WhatsApp',
      sendAlert: 'Enviar Alerta',
      alertMessage: 'Mensaje de Alerta',
      selectFarmers: 'Seleccionar Agricultores',
      alertHistory: 'Historial de Alertas',
      
      // Weather
      currentWeather: 'Clima Actual',
      temperature: 'Temperatura',
      humidity: 'Humedad',
      rainfall: 'Lluvia',
      windSpeed: 'Velocidad del Viento',
      riskLevel: 'Nivel de Riesgo',
      
      // Pest Names
      pestNames: {
        'aphis-craccivora': 'Pulgón del Cacahuete',
        'bemisia-tabaci': 'Mosca Blanca',
        'cicadella-viridis': 'Chicharrita Verde',
        'gryllotalpa-africana': 'Grillo Topo Africano',
        'helicoverpa-armigera': 'Gusano del Algodón',
        'spodoptera-litura': 'Gusano del Tabaco'
      },
      
      // Severity Levels
      severityLevels: {
        low: 'Bajo',
        medium: 'Medio',
        high: 'Alto',
        critical: 'Crítico'
      }
    }
  },
  hi: {
    translation: {
      // Navigation
      home: 'होम',
      detection: 'कीट की पहचान',
      dashboard: 'डैशबोर्ड',
      weather: 'मौसम',
      about: 'के बारे में',
      register: 'रजिस्टर',
      alerts: 'अलर्ट',
      
      // Common
      loading: 'लोड हो रहा है...',
      error: 'त्रुटि',
      success: 'सफलता',
      cancel: 'रद्द करें',
      save: 'सेव करें',
      send: 'भेजें',
      back: 'वापस',
      next: 'अगला',
      
      // Home Page
      welcomeTitle: 'आधुनिक किसानों के लिए स्मार्ट कीट की पहचान',
      welcomeDescription: 'स्वस्थ फसलों के लिए AI-संचालित कीट पहचान और उपचार सुझाव',
      startDetection: 'पहचान शुरू करें',
      viewDashboard: 'डैशबोर्ड देखें',
      
      // Detection
      pestDetection: 'कीट की पहचान',
      uploadImage: 'फोटो अपलोड करें',
      takePhoto: 'फोटो लें',
      detectPest: 'कीट की पहचान करें',
      confidence: 'विश्वास',
      severity: 'गंभीरता',
      treatments: 'उपचार',
      immediate: 'तत्काल कार्रवाई',
      chemical: 'रासायनिक उपचार',
      organic: 'जैविक उपचार',
      followUp: 'अनुवर्तन',
      
      pestNames: {
        'aphis-craccivora': 'मूंगफली का माहू',
        'bemisia-tabaci': 'सफेद मक्खी',
        'cicadella-viridis': 'हरा फुदका',
        'gryllotalpa-africana': 'अफ्रीकी मोल क्रिकेट',
        'helicoverpa-armigera': 'कपास का बॉलवर्म',
        'spodoptera-litura': 'तंबाकू का कटवर्म'
      },
      
      severityLevels: {
        low: 'कम',
        medium: 'मध्यम',
        high: 'उच्च',
        critical: 'गंभीर'
      }
    }
  },
  te: {
    translation: {
      // Navigation
      home: 'హోమ్',
      detection: 'కీటక గుర్తింపు',
      dashboard: 'డాష్‌బోర్డ్',
      weather: 'వాతావరణం',
      about: 'గురించి',
      register: 'నమోదు',
      alerts: 'హెచ్చరికలు',
      
      // Common
      loading: 'లోడ్ అవుతోంది...',
      error: 'లోపం',
      success: 'విజయం',
      cancel: 'రద్దు చేయండి',
      save: 'సేవ్ చేయండి',
      send: 'పంపండి',
      back: 'వెనుకకు',
      next: 'తదుపరి',
      
      // Home Page
      welcomeTitle: 'ఆధునిక రైతుల కోసం స్మార్ట్ కీటక గుర్తింపు',
      welcomeDescription: 'ఆరోగ్యకరమైన పంటల కోసం AI-శక్తితో కీటక గుర్తింపు మరియు చికిత్స సిఫార్సులు',
      startDetection: 'గుర్తింపు ప్రారంభించండి',
      viewDashboard: 'డాష్‌బోర్డ్ చూడండి',
      
      // Detection
      pestDetection: 'కీటక గుర్తింపు',
      uploadImage: 'చిత్రం అప్‌లోడ్ చేయండి',
      takePhoto: 'ఫోటో తీయండి',
      detectPest: 'కీటకాన్ని గుర్తించండి',
      confidence: 'నమ్మకం',
      severity: 'తీవ్రత',
      treatments: 'చికిత్సలు',
      immediate: 'తక్షణ చర్యలు',
      chemical: 'రసాయన చికిత్స',
      organic: 'సేంద్రీయ చికిత్స',
      followUp: 'అనుసరణ',
      
      pestNames: {
        'aphis-craccivora': 'వేరుశెనగ లేత కీటకం',
        'bemisia-tabaci': 'తెల్ల ఈగ',
        'cicadella-viridis': 'ఆకుపచ్చ ఎగిరే కీటకం',
        'gryllotalpa-africana': 'ఆఫ్రికన్ మోల్ క్రికెట్',
        'helicoverpa-armigera': 'పత్తి బాల్వార్మ్',
        'spodoptera-litura': 'పొగాకు కట్వార్మ్'
      },
      
      severityLevels: {
        low: 'తక్కువ',
        medium: 'మధ్యస్థం',
        high: 'అధికం',
        critical: 'విపత్కర'
      }
    }
  },
  fr: {
    translation: {
      home: 'Accueil',
      detection: 'Détection des Parasites',
      dashboard: 'Tableau de Bord',
      weather: 'Météo',
      about: 'À Propos',
      register: 'S\'inscrire',
      alerts: 'Alertes',
      loading: 'Chargement...',
      welcomeTitle: 'Détection Intelligente des Parasites pour Agriculteurs Modernes',
      pestDetection: 'Détection des Parasites',
      uploadImage: 'Télécharger Image',
      takePhoto: 'Prendre Photo'
    }
  },
  zh: {
    translation: {
      home: '首页',
      detection: '害虫检测',
      dashboard: '仪表板',
      weather: '天气',
      about: '关于',
      register: '注册',
      alerts: '警报',
      loading: '加载中...',
      welcomeTitle: '现代农民的智能害虫检测',
      pestDetection: '害虫检测',
      uploadImage: '上传图片',
      takePhoto: '拍照'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;