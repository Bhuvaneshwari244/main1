import React from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, Users, Globe, Award, Target, Heart } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🌱</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('about')} Smart Farm AI
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering farmers worldwide with AI-powered pest detection and sustainable farming solutions
          </p>
        </div>

        {/* Mission Section */}
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To revolutionize agriculture through intelligent pest detection technology, helping farmers protect their crops, 
                increase yields, and adopt sustainable farming practices for a better future.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Powered Detection</h3>
              <p className="text-gray-600">Advanced machine learning algorithms trained on thousands of images for accurate pest identification.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Globe className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Accessibility</h3>
              <p className="text-gray-600">Available in 10+ languages, making agricultural technology accessible to farmers worldwide.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Driven</h3>
              <p className="text-gray-600">Built with input from agricultural experts and farmers to ensure practical, real-world solutions.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Award className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Proven Accuracy</h3>
              <p className="text-gray-600">95.7% detection accuracy rate, validated through extensive testing and farmer feedback.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Heart className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable Focus</h3>
              <p className="text-gray-600">Promotes eco-friendly farming practices with organic treatment recommendations.</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <Target className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real-Time Solutions</h3>
              <p className="text-gray-600">Instant detection and treatment recommendations to prevent crop damage and loss.</p>
            </div>
          </div>

          {/* Technology Section */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technology Behind Smart Farm AI</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Machine Learning</h3>
                <p className="text-gray-600 mb-4">
                  Our AI models are trained on extensive datasets of pest images, using convolutional neural networks 
                  to achieve high accuracy in pest identification across various crops and conditions.
                </p>
                <ul className="text-gray-600 space-y-1">
                  <li>• Deep learning neural networks</li>
                  <li>• Computer vision algorithms</li>
                  <li>• Continuous model improvement</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">User Experience</h3>
                <p className="text-gray-600 mb-4">
                  Designed with farmers in mind, our interface is intuitive, mobile-friendly, and works offline 
                  to ensure accessibility in remote agricultural areas.
                </p>
                <ul className="text-gray-600 space-y-1">
                  <li>• Mobile-first design</li>
                  <li>• Offline functionality</li>
                  <li>• Multi-language support</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Impact Section */}
          <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-6 text-center">Our Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-2">50K+</div>
                <div className="text-green-100">Farmers Helped</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">1M+</div>
                <div className="text-green-100">Crops Analyzed</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">25%</div>
                <div className="text-green-100">Yield Increase</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-2">30%</div>
                <div className="text-green-100">Pesticide Reduction</div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-gray-600 mb-6">
              Have questions or suggestions? We'd love to hear from you and help improve farming practices together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@smartfarmai.com" className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Contact Us
              </a>
              <a href="#" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Join Community
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};