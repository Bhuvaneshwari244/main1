import React, { useState } from 'react';
import { UserPlus, Phone, MapPin, Sprout } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import PhoneInput from 'react-phone-number-input';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { useAppContext } from '../contexts/AppContext';
import { Farmer } from '../types/pest';
import 'react-phone-number-input/style.css';

export const FarmerRegistration: React.FC = () => {
  const { t } = useTranslation();
  const { addFarmer } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    farmSize: '',
    crops: '',
    whatsappEnabled: true
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !isValidPhoneNumber(formData.phone)) {
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const farmer: Farmer = {
      id: Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      location: formData.location,
      farmSize: parseFloat(formData.farmSize) || 0,
      crops: formData.crops.split(',').map(c => c.trim()),
      registrationDate: new Date(),
      whatsappEnabled: formData.whatsappEnabled,
      preferredLanguage: 'en'
    };
    
    addFarmer(farmer);
    setLoading(false);
    setSuccess(true);
    
    // Reset form
    setTimeout(() => {
      setFormData({
        name: '',
        phone: '',
        location: '',
        farmSize: '',
        crops: '',
        whatsappEnabled: true
      });
      setSuccess(false);
    }, 2000);
  };
  
  if (success) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserPlus className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Registration Successful!</h3>
          <p className="text-gray-600">You will now receive WhatsApp alerts for pest detections and treatments.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <UserPlus className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{t('farmerRegistration')}</h2>
        <p className="text-gray-600 mt-2">Register to receive WhatsApp alerts</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('fullName')} *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter your full name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('phoneNumber')} *
          </label>
          <PhoneInput
            international
            defaultCountry="IN"
            value={formData.phone}
            onChange={(value) => setFormData(prev => ({ ...prev, phone: value || '' }))}
            className="w-full"
            style={{
              '--PhoneInputCountrySelectArrow-color': '#6B7280',
              '--PhoneInput-color': '#1F2937'
            }}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            {t('location')}
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="City, State, Country"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Sprout className="w-4 h-4 inline mr-1" />
            {t('farmSize')}
          </label>
          <input
            type="number"
            step="0.1"
            value={formData.farmSize}
            onChange={(e) => setFormData(prev => ({ ...prev, farmSize: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="e.g., 5.5"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('crops')}
          </label>
          <input
            type="text"
            value={formData.crops}
            onChange={(e) => setFormData(prev => ({ ...prev, crops: e.target.value }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="e.g., Peanuts, Cotton, Rice"
          />
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="whatsapp"
            checked={formData.whatsappEnabled}
            onChange={(e) => setFormData(prev => ({ ...prev, whatsappEnabled: e.target.checked }))}
            className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
          />
          <label htmlFor="whatsapp" className="ml-2 text-sm text-gray-700">
            {t('enableWhatsApp')}
          </label>
        </div>
        
        <button
          type="submit"
          disabled={loading || !formData.name || !formData.phone || !isValidPhoneNumber(formData.phone || '')}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? t('loading') : t('registerFarmer')}
        </button>
      </form>
    </div>
  );
};