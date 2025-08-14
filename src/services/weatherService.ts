import { WeatherData } from '../types/pest';

export const getCurrentWeather = async (location?: string): Promise<WeatherData> => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock weather data - in production, this would call a real weather API
  const weatherData: WeatherData = {
    temperature: 28 + Math.random() * 10,
    humidity: 60 + Math.random() * 30,
    rainfall: Math.random() * 20,
    windSpeed: 5 + Math.random() * 15,
    conditions: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'][Math.floor(Math.random() * 4)],
    riskLevel: (['low', 'medium', 'high'] as const)[Math.floor(Math.random() * 3)],
    alerts: [
      'High humidity may increase fungal disease risk',
      'Optimal conditions for pest monitoring',
      'Consider irrigation based on rainfall forecast'
    ].slice(0, Math.floor(Math.random() * 3) + 1)
  };

  return weatherData;
};