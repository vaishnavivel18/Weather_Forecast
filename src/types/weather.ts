export interface WeatherData {
  date: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  pressure: number;
}

export interface WeatherPrediction extends WeatherData {
  model: string;
  confidence: number;
}

export interface ModelPerformance {
  name: string;
  accuracy: number;
  rmse: number;
  mae: number;
  description: string;
}
