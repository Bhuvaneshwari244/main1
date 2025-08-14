import React from 'react';
import { useTranslation } from 'react-i18next';
import { WhatsAppAlerts } from '../components/WhatsAppAlerts';

export const AlertsPage: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('whatsappAlerts')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Send instant WhatsApp alerts to registered farmers about pest detections, treatment recommendations, and farming tips.
          </p>
        </div>
        
        <WhatsAppAlerts />
      </div>
    </div>
  );
};