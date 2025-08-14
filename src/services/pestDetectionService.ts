import { DetectionResult, Pest } from '../types/pest';

// Comprehensive pest database for peanut farming
const pestDatabase: Record<string, Pest> = {
  'aphis-craccivora': {
    id: 'aphis-craccivora',
    name: 'Groundnut Aphid',
    scientificName: 'Aphis craccivora',
    severity: 'medium',
    symptoms: [
      'Small green or black insects on leaves',
      'Yellowing and curling of leaves',
      'Sticky honeydew on plant surface',
      'Stunted plant growth'
    ],
    treatments: {
      immediate: [
        'Isolate affected plants',
        'Remove heavily infested leaves',
        'Increase ventilation around plants',
        'Monitor for spread to other plants'
      ],
      chemical: [
        {
          pesticide: 'Imidacloprid 17.8% SL',
          dosage: '0.5ml per liter of water',
          safetyPeriod: '21 days before harvest',
          cost: '₹15-20 per acre'
        },
        {
          pesticide: 'Thiamethoxam 25% WG',
          dosage: '0.2g per liter of water',
          safetyPeriod: '21 days before harvest',
          cost: '₹25-30 per acre'
        }
      ],
      organic: [
        'Neem oil spray (3-5ml per liter)',
        'Soap water solution (5ml per liter)',
        'Release ladybird beetles as biological control',
        'Garlic-chili extract spray'
      ],
      followUp: [
        'Monitor plants daily for 7 days',
        'Repeat treatment if symptoms persist',
        'Improve drainage and air circulation',
        'Apply balanced fertilizer to strengthen plants'
      ]
    },
    images: [
      'https://images.pexels.com/photos/4021521/pexels-photo-4021521.jpeg'
    ]
  },
  'bemisia-tabaci': {
    id: 'bemisia-tabaci',
    name: 'Whitefly',
    scientificName: 'Bemisia tabaci',
    severity: 'high',
    symptoms: [
      'Small white flying insects',
      'Yellow spots on leaves',
      'Sooty mold on leaves',
      'Leaf wilting and dropping'
    ],
    treatments: {
      immediate: [
        'Remove infected leaves immediately',
        'Use yellow sticky traps',
        'Quarantine affected plants',
        'Increase air circulation'
      ],
      chemical: [
        {
          pesticide: 'Spiromesifen 22.9% SC',
          dosage: '1ml per liter of water',
          safetyPeriod: '15 days before harvest',
          cost: '₹40-50 per acre'
        }
      ],
      organic: [
        'Neem oil application',
        'Reflective mulch installation',
        'Beneficial insect release',
        'Essential oil sprays'
      ],
      followUp: [
        'Weekly monitoring for 4 weeks',
        'Maintain yellow traps',
        'Regular neem treatments',
        'Check for virus symptoms'
      ]
    },
    images: [
      'https://images.pexels.com/photos/4021521/pexels-photo-4021521.jpeg'
    ]
  }
};

// Simulate AI detection with consistent results
export const detectPest = async (
  imageData: string,
  location?: { lat: number; lng: number; address: string }
): Promise<DetectionResult> => {
  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Create a simple hash from image data for consistency
  const imageHash = btoa(imageData.substring(0, 100)).replace(/[^a-zA-Z0-9]/g, '');
  const pestKeys = Object.keys(pestDatabase);
  const selectedPest = pestDatabase[pestKeys[parseInt(imageHash, 36) % pestKeys.length]];

  // Simulate confidence based on image quality (length as proxy)
  const confidence = Math.min(95, 75 + (imageData.length % 20));

  const result: DetectionResult = {
    id: Date.now().toString(),
    pest: selectedPest,
    confidence,
    timestamp: new Date(),
    location,
    image: imageData,
    severity: selectedPest.severity,
    recommendations: [
      'Apply recommended treatment immediately',
      'Monitor affected area daily',
      'Prevent spread to healthy plants',
      'Consult local agricultural expert if symptoms worsen'
    ]
  };

  return result;
};