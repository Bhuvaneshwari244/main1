import React, { useState } from 'react';
import { MessageCircle, Send, Users, Clock, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '../contexts/AppContext';
import { format } from 'date-fns';

export const WhatsAppAlerts: React.FC = () => {
  const { t } = useTranslation();
  const { farmers, alerts, sendWhatsAppAlert } = useAppContext();
  const [message, setMessage] = useState('');
  const [selectedFarmers, setSelectedFarmers] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  
  const handleSendAlert = async () => {
    if (!message.trim() || selectedFarmers.length === 0) return;
    
    setSending(true);
    
    for (const farmerId of selectedFarmers) {
      sendWhatsAppAlert(farmerId, message, 'manual');
      // Add small delay between messages
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    setSending(false);
    setMessage('');
    setSelectedFarmers([]);
  };
  
  const toggleFarmerSelection = (farmerId: string) => {
    setSelectedFarmers(prev => 
      prev.includes(farmerId) 
        ? prev.filter(id => id !== farmerId)
        : [...prev, farmerId]
    );
  };
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Send New Alert */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <MessageCircle className="w-6 h-6 text-green-600" />
          <h2 className="text-xl font-bold text-gray-900">{t('sendAlert')}</h2>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('alertMessage')}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Enter your alert message..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Users className="w-4 h-4 inline mr-1" />
              {t('selectFarmers')} ({selectedFarmers.length} selected)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
              {farmers.filter(f => f.whatsappEnabled).map(farmer => (
                <label key={farmer.id} className="flex items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                  <input
                    type="checkbox"
                    checked={selectedFarmers.includes(farmer.id)}
                    onChange={() => toggleFarmerSelection(farmer.id)}
                    className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
                  />
                  <div className="ml-3">
                    <p className="font-medium text-gray-900">{farmer.name}</p>
                    <p className="text-sm text-gray-600">{farmer.phone}</p>
                    <p className="text-xs text-gray-500">{farmer.location}</p>
                  </div>
                </label>
              ))}
            </div>
            {farmers.filter(f => f.whatsappEnabled).length === 0 && (
              <p className="text-gray-500 text-center py-4">No registered farmers with WhatsApp enabled</p>
            )}
          </div>
          
          <button
            onClick={handleSendAlert}
            disabled={sending || !message.trim() || selectedFarmers.length === 0}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {sending ? 'Sending...' : `${t('send')} Alert to ${selectedFarmers.length} Farmers`}
          </button>
        </div>
      </div>
      
      {/* Alert History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">{t('alertHistory')}</h2>
        </div>
        
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No alerts sent yet</p>
          ) : (
            alerts.slice(0, 10).map(alert => {
              const farmer = farmers.find(f => f.id === alert.farmerId);
              return (
                <div key={alert.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${alert.sent ? 'bg-green-500' : 'bg-yellow-500'}`} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-gray-900">{farmer?.name || 'Unknown Farmer'}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className={`px-2 py-1 rounded text-xs ${
                          alert.type === 'detection' ? 'bg-red-100 text-red-700' :
                          alert.type === 'treatment' ? 'bg-blue-100 text-blue-700' :
                          alert.type === 'weather' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {alert.type}
                        </span>
                        {alert.sent && <CheckCircle className="w-4 h-4 text-green-500" />}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{alert.message}</p>
                    <p className="text-xs text-gray-500">{format(new Date(alert.timestamp), 'PPpp')}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};