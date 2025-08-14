import React from 'react';
import { useTranslation } from 'react-i18next';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

export const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const { detectionResults, farmStats } = useAppContext();

  const recentDetections = detectionResults.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t('dashboard')}
          </h1>
          <p className="text-gray-600">
            Monitor your farm health and pest detection analytics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Detections</p>
                <p className="text-2xl font-bold text-gray-900">{farmStats.totalDetections}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Health Score</p>
                <p className="text-2xl font-bold text-green-600">{farmStats.healthScore}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Risk Level</p>
                <p className={`text-2xl font-bold capitalize ${
                  farmStats.riskLevel === 'high' ? 'text-red-600' :
                  farmStats.riskLevel === 'medium' ? 'text-yellow-600' : 'text-green-600'
                }`}>
                  {farmStats.riskLevel}
                </p>
              </div>
              {farmStats.riskLevel === 'high' ? 
                <AlertTriangle className="w-8 h-8 text-red-600" /> :
                <CheckCircle className="w-8 h-8 text-green-600" />
              }
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pests Found</p>
                <p className="text-2xl font-bold text-purple-600">{farmStats.pestsDetected}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Recent Detections */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Detections</h2>
          {recentDetections.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No detections yet. Start by detecting pests in your crops!</p>
          ) : (
            <div className="space-y-4">
              {recentDetections.map((detection) => (
                <div key={detection.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{detection.pest.name}</h3>
                      <p className="text-sm text-gray-600">{detection.pest.scientificName}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        detection.severity === 'critical' ? 'bg-red-100 text-red-700' :
                        detection.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                        detection.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {detection.severity}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">
                        {Math.round(detection.confidence)}% confident
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};