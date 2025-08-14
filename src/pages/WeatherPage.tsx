import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Cloud, Droplets, Wind, Thermometer, AlertTriangle } from 'lucide-react';
import { getCurrentWeather } from '../services/weatherService';
import { useAppContext } from '../contexts/AppContext';

export const WeatherPage: React.FC = () => {
  const { t } = useTranslation();
  const { weatherData, setWeatherData } = useAppContext();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadWeather = async () => {
      if (!weatherData) {
        setLoading(true);
        try {
          const data = await getCurrentWeather();
          setWeatherData(data);
        } catch (error) {
          console.error('Failed to load weather:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    loadWeather();
  }, [weatherData, setWeatherData]);

  const refreshWeather = async () => {
    setLoading(true);
    try {
      const data = await getCurrentWeather();
      setWeatherData(data);
    } catch (error) {
      console.error('Failed to refresh weather:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !weatherData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-pulse">
              <Cloud className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <p className="text-gray-600">{t('loading')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!weatherData) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t('currentWeather')}
          </h1>
          <p className="text-gray-600">
            Weather conditions and pest risk assessment
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Main Weather Card */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <Thermometer className="w-8 h-8 text-red-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">{t('temperature')}</p>
                <p className="text-2xl font-bold text-gray-900">{weatherData.temperature.toFixed(1)}°C</p>
              </div>

              <div className="text-center">
                <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">{t('humidity')}</p>
                <p className="text-2xl font-bold text-gray-900">{weatherData.humidity.toFixed(1)}%</p>
              </div>

              <div className="text-center">
                <Cloud className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">{t('rainfall')}</p>
                <p className="text-2xl font-bold text-gray-900">{weatherData.rainfall.toFixed(1)}mm</p>
              </div>

              <div className="text-center">
                <Wind className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">{t('windSpeed')}</p>
                <p className="text-2xl font-bold text-gray-900">{weatherData.windSpeed.toFixed(1)} km/h</p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-lg text-gray-700 mb-2">Current Conditions: <span className="font-semibold">{weatherData.conditions}</span></p>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                weatherData.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                weatherData.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                <AlertTriangle className="w-4 h-4" />
                <span className="font-medium">{t('riskLevel')}: {weatherData.riskLevel.toUpperCase()}</span>
              </div>
            </div>

            <button
              onClick={refreshWeather}
              disabled={loading}
              className="mt-6 w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {loading ? t('loading') : 'Refresh Weather Data'}
            </button>
          </div>

          {/* Weather Alerts */}
          {weatherData.alerts.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <h2 className="text-lg font-semibold text-yellow-800">Weather Alerts</h2>
              </div>
              <ul className="space-y-2">
                {weatherData.alerts.map((alert, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0" />
                    <span className="text-yellow-800">{alert}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Weather Impact on Pests */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Pest Risk Assessment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">High Humidity Impact</h3>
                <p className="text-blue-800 text-sm">Current humidity levels may increase fungal disease risk. Monitor plants closely and ensure good ventilation.</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">Temperature Conditions</h3>
                <p className="text-green-800 text-sm">Current temperature is optimal for most crop growth. Continue regular monitoring for pest activity.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};