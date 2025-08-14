import React from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin, 
  ArrowLeft,
  Droplets,
  Leaf,
  Zap,
  MessageCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { useAppContext } from '../contexts/AppContext';

export const DetectionResults: React.FC = () => {
  const { t } = useTranslation();
  const { currentDetection, setCurrentDetection, farmers, sendWhatsAppAlert } = useAppContext();

  if (!currentDetection) return null;

  const { pest, confidence, timestamp, location, image, severity } = currentDetection;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-700 bg-red-100 border-red-200';
      case 'high': return 'text-orange-700 bg-orange-100 border-orange-200';
      case 'medium': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'low': return 'text-green-700 bg-green-100 border-green-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const handleSendAlert = () => {
    const alertMessage = `🚨 Pest Detected: ${pest.name}\nSeverity: ${severity.toUpperCase()}\nConfidence: ${Math.round(confidence)}%\n\nImmediate actions needed. Check your Smart Farm AI app for detailed treatment recommendations.`;
    
    farmers.forEach(farmer => {
      if (farmer.whatsappEnabled) {
        sendWhatsAppAlert(farmer.id, alertMessage, 'detection');
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => setCurrentDetection(null)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          {t('back')}
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Detection Results</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image and Basic Info */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="aspect-square relative">
            <img
              src={image}
              alt="Detected pest"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <div className={`px-3 py-1 rounded-full border ${getSeverityColor(severity)} flex items-center gap-2`}>
                {getSeverityIcon(severity)}
                <span className="font-medium capitalize">{t(`severityLevels.${severity}`)}</span>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {t(`pestNames.${pest.id}`) || pest.name}
            </h2>
            <p className="text-gray-600 italic mb-4">{pest.scientificName}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{Math.round(confidence)}%</div>
                <div className="text-sm text-blue-700">{t('confidence')}</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {format(new Date(timestamp), 'HH:mm')}
                </div>
                <div className="text-sm text-green-700">Detection Time</div>
              </div>
            </div>
            
            {location && (
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <MapPin className="w-4 h-4" />
                <span>{location.address}</span>
              </div>
            )}
          </div>
        </div>

        {/* Treatment Recommendations */}
        <div className="space-y-6">
          {/* Immediate Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-bold text-gray-900">{t('immediate')}</h3>
            </div>
            <ul className="space-y-2">
              {pest.treatments.immediate.map((action, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700">{action}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Chemical Treatment */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Droplets className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-bold text-gray-900">{t('chemical')}</h3>
            </div>
            <div className="space-y-4">
              {pest.treatments.chemical.map((treatment, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">{treatment.pesticide}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Dosage:</span>
                      <span className="font-medium ml-1">{treatment.dosage}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Safety:</span>
                      <span className="font-medium ml-1">{treatment.safetyPeriod}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Cost:</span>
                      <span className="font-medium ml-1">{treatment.cost}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Organic Treatment */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Leaf className="w-6 h-6 text-green-600" />
              <h3 className="text-lg font-bold text-gray-900">{t('organic')}</h3>
            </div>
            <ul className="space-y-2">
              {pest.treatments.organic.map((treatment, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700">{treatment}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow-up Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
              <h3 className="text-lg font-bold text-gray-900">{t('followUp')}</h3>
            </div>
            <ul className="space-y-2">
              {pest.treatments.followUp.map((action, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                  <span className="text-gray-700">{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* WhatsApp Alert Button */}
      {farmers.some(f => f.whatsappEnabled) && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-1">Alert Registered Farmers</h3>
              <p className="text-green-700">Send WhatsApp alert to {farmers.filter(f => f.whatsappEnabled).length} registered farmers</p>
            </div>
            <button
              onClick={handleSendAlert}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Send Alert
            </button>
          </div>
        </div>
      )}
    </div>
  );
};