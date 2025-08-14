import React from 'react';
import { 
  Home, 
  Search, 
  BarChart3, 
  Cloud, 
  Info, 
  UserPlus, 
  MessageCircle 
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from './LanguageToggle';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const { t } = useTranslation();
  
  const navItems = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'detection', icon: Search, label: t('detection') },
    { id: 'dashboard', icon: BarChart3, label: t('dashboard') },
    { id: 'weather', icon: Cloud, label: t('weather') },
    { id: 'register', icon: UserPlus, label: t('register') },
    { id: 'alerts', icon: MessageCircle, label: t('alerts') },
    { id: 'about', icon: Info, label: t('about') }
  ];
  
  return (
    <nav className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="text-white text-xl font-bold">
              🌱 Smart Farm AI
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onPageChange(item.id)}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? 'bg-white/20 text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon size={18} className="mr-2" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
          
          <LanguageToggle />
        </div>
        
        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="grid grid-cols-4 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex flex-col items-center px-2 py-2 rounded-md text-xs font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={16} className="mb-1" />
                  <span className="truncate w-full text-center">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};