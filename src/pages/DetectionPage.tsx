import React from 'react';
import { useTranslation } from 'react-i18next';
import { RealTimeDetection } from '../components/RealTimeDetection';

export const DetectionPage: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t('pestDetection')}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Use AI-powered detection to identify pests in your crops and get instant treatment recommendations.
          </p>
        </div>
        
        <RealTimeDetection />
      </div>
    </div>
  );
};