import { WeatherData, WeatherPrediction, ModelPerformance } from '../types/weather';

export const generateHistoricalData = (days: number): WeatherData[] => {
  const data: WeatherData[] = [];
  const today = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    const baseTemp = 20 + Math.sin(i / 30) * 10;
    const baseHumidity = 60 + Math.sin(i / 20) * 20;
    const seasonalVariation = Math.sin((i / 365) * 2 * Math.PI) * 5;

    data.push({
      date: date.toISOString().split('T')[0],
      temperature: parseFloat((baseTemp + seasonalVariation + (Math.random() - 0.5) * 5).toFixed(1)),
      humidity: parseFloat((baseHumidity + (Math.random() - 0.5) * 15).toFixed(1)),
      rainfall: parseFloat((Math.random() * 10).toFixed(1)),
      windSpeed: parseFloat((5 + Math.random() * 15).toFixed(1)),
      pressure: parseFloat((1010 + (Math.random() - 0.5) * 20).toFixed(1))
    });
  }

  return data;
};

export const predictWeather = (
  historicalData: WeatherData[],
  daysAhead: number,
  model: string
): WeatherPrediction[] => {
  const predictions: WeatherPrediction[] = [];
  const lastData = historicalData[historicalData.length - 1];

  const modelVariance: Record<string, number> = {
    'Linear Regression': 0.15,
    'Random Forest': 0.08,
    'SVM': 0.12,
    'LSTM': 0.05
  };

  const variance = modelVariance[model] || 0.1;

  for (let i = 1; i <= daysAhead; i++) {
    const date = new Date(lastData.date);
    date.setDate(date.getDate() + i);

    const trend = i * 0.2;

    predictions.push({
      date: date.toISOString().split('T')[0],
      temperature: parseFloat((lastData.temperature + trend + (Math.random() - 0.5) * 10 * variance).toFixed(1)),
      humidity: parseFloat((lastData.humidity + (Math.random() - 0.5) * 20 * variance).toFixed(1)),
      rainfall: parseFloat((Math.random() * 8).toFixed(1)),
      windSpeed: parseFloat((lastData.windSpeed + (Math.random() - 0.5) * 5 * variance).toFixed(1)),
      pressure: parseFloat((lastData.pressure + (Math.random() - 0.5) * 15 * variance).toFixed(1)),
      model,
      confidence: parseFloat((85 + Math.random() * 10).toFixed(1))
    });
  }

  return predictions;
};

export const modelPerformanceData: ModelPerformance[] = [
  {
    name: 'LSTM (Deep Learning)',
    accuracy: 94.5,
    rmse: 1.2,
    mae: 0.9,
    description: 'Best for time series, captures long-term dependencies'
  },
  {
    name: 'Random Forest',
    accuracy: 89.3,
    rmse: 2.1,
    mae: 1.6,
    description: 'Ensemble method, handles non-linear relationships well'
  },
  {
    name: 'SVM',
    accuracy: 85.7,
    rmse: 2.8,
    mae: 2.1,
    description: 'Effective for high-dimensional data'
  },
  {
    name: 'Linear Regression',
    accuracy: 78.2,
    rmse: 3.5,
    mae: 2.8,
    description: 'Simple baseline model, fast training'
  }
];
