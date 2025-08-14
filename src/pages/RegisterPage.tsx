import React from 'react';
import { useTranslation } from 'react-i18next';
import { FarmerRegistration } from '../components/FarmerRegistration';

export const RegisterPage: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('farmerRegistration')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join our community of smart farmers and receive instant WhatsApp alerts for pest detections and treatment recommendations.
          </p>
        </div>
        
        <FarmerRegistration />
      </div>
    </div>
  );
};