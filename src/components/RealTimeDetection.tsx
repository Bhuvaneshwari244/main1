import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { Camera, Upload, Zap, MapPin, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { detectPest } from '../services/pestDetectionService';
import { DetectionResults } from './DetectionResults';
import { useAppContext } from '../contexts/AppContext';

export const RealTimeDetection: React.FC = () => {
  const { t } = useTranslation();
  const { addDetectionResult, currentDetection } = useAppContext();
  const webcamRef = useRef<Webcam>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isDetecting, setIsDetecting] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processImage = useCallback(async (imageData: string) => {
    setIsDetecting(true);
    setError(null);
    
    try {
      // Get location if available
      let location;
      if (navigator.geolocation) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              timeout: 5000,
              enableHighAccuracy: false
            });
          });
          
          location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`
          };
        } catch (error) {
          console.log('Location access denied or unavailable');
        }
      }
      
      const result = await detectPest(imageData, location);
      addDetectionResult(result);
    } catch (error) {
      console.error('Detection failed:', error);
      setError('Detection failed. Please try again with a clearer image.');
    } finally {
      setIsDetecting(false);
    }
  }, [addDetectionResult]);

  const capturePhoto = useCallback(async () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        await processImage(imageSrc);
        setShowCamera(false);
      }
    }
  }, [processImage]);

  const handleFileUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const imageData = e.target?.result as string;
        await processImage(imageData);
      };
      reader.readAsDataURL(file);
    }
    
    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [processImage]);

  if (currentDetection && !isDetecting) {
    return <DetectionResults />;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">{t('pestDetection')}</h2>
          <p className="opacity-90">Upload an image or use your camera to detect pests</p>
        </div>

        {/* Detection Interface */}
        <div className="p-6">
          {!showCamera ? (
            <div className="space-y-6">
              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setShowCamera(true)}
                  disabled={isDetecting}
                  className="flex items-center justify-center gap-3 p-6 bg-blue-50 hover:bg-blue-100 rounded-xl border-2 border-dashed border-blue-300 transition-colors disabled:opacity-50"
                >
                  <Camera className="w-8 h-8 text-blue-600" />
                  <div>
                    <div className="font-medium text-blue-900">{t('takePhoto')}</div>
                    <div className="text-sm text-blue-600">Use camera</div>
                  </div>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isDetecting}
                  className="flex items-center justify-center gap-3 p-6 bg-green-50 hover:bg-green-100 rounded-xl border-2 border-dashed border-green-300 transition-colors disabled:opacity-50"
                >
                  <Upload className="w-8 h-8 text-green-600" />
                  <div>
                    <div className="font-medium text-green-900">{t('uploadImage')}</div>
                    <div className="text-sm text-green-600">From gallery</div>
                  </div>
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              {/* Status */}
              {isDetecting && (
                <div className="text-center py-8">
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-50 rounded-full">
                    <Zap className="w-5 h-5 text-blue-600 animate-pulse" />
                    <span className="font-medium text-blue-900">Analyzing image...</span>
                  </div>
                  <p className="text-gray-600 mt-4">AI is processing your image for pest detection</p>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-700">{error}</p>
                </div>
              )}

              {/* Information Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Zap className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                  <div className="font-medium text-gray-900">AI Powered</div>
                  <div className="text-sm text-gray-600">95.7% accuracy</div>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <div className="font-medium text-gray-900">Location Tagged</div>
                  <div className="text-sm text-gray-600">GPS coordinates</div>
                </div>
                
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="font-medium text-gray-900">Instant Results</div>
                  <div className="text-sm text-gray-600">Real-time detection</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <Webcam
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="w-full rounded-lg"
                  videoConstraints={{
                    facingMode: { ideal: "environment" }
                  }}
                />
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={capturePhoto}
                  disabled={isDetecting}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {isDetecting ? 'Analyzing...' : 'Capture & Detect'}
                </button>
                
                <button
                  onClick={() => setShowCamera(false)}
                  disabled={isDetecting}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  {t('cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};