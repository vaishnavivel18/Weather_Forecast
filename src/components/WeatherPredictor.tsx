import { useState } from 'react';
import { Calendar, Thermometer, Droplets, Wind, Gauge, Cloud, Sparkles } from 'lucide-react';
import { generateHistoricalData, predictWeather } from '../utils/weatherData';
import { WeatherPrediction } from '../types/weather';

export default function WeatherPredictor() {
  const [selectedModel, setSelectedModel] = useState('LSTM');
  const [daysAhead, setDaysAhead] = useState(7);
  const [predictions, setPredictions] = useState<WeatherPrediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const models = ['LSTM', 'Random Forest', 'SVM', 'Linear Regression'];

  const handlePredict = () => {
    setIsLoading(true);
    setTimeout(() => {
      const historicalData = generateHistoricalData(90);
      const newPredictions = predictWeather(historicalData, daysAhead, selectedModel);
      setPredictions(newPredictions);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
            <Sparkles className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Weather Prediction Demo
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select an AI model and forecast period to generate weather predictions
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-3xl p-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Select AI Model
                </label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 font-medium"
                >
                  {models.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Forecast Days Ahead
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={daysAhead}
                  onChange={(e) => setDaysAhead(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-white border-2 border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 font-medium"
                />
              </div>
            </div>

            <button
              onClick={handlePredict}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
            >
              {isLoading ? 'Generating Predictions...' : 'Generate Weather Forecast'}
            </button>
          </div>

          {predictions.length > 0 && (
            <div className="mt-12 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Forecast Results
                </h3>
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                  {predictions[0].confidence}% Confidence
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {predictions.slice(0, 7).map((pred, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-100 hover:border-blue-200"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <span className="font-bold text-gray-900">{pred.date}</span>
                      </div>
                      <span className="text-sm text-gray-500 font-medium">Day {index + 1}</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-5 h-5 text-red-500" />
                        <div>
                          <div className="text-xs text-gray-500 font-medium">Temp</div>
                          <div className="text-lg font-bold text-gray-900">{pred.temperature}°C</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-blue-500" />
                        <div>
                          <div className="text-xs text-gray-500 font-medium">Humidity</div>
                          <div className="text-lg font-bold text-gray-900">{pred.humidity}%</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Cloud className="w-5 h-5 text-sky-500" />
                        <div>
                          <div className="text-xs text-gray-500 font-medium">Rainfall</div>
                          <div className="text-lg font-bold text-gray-900">{pred.rainfall}mm</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Wind className="w-5 h-5 text-teal-500" />
                        <div>
                          <div className="text-xs text-gray-500 font-medium">Wind</div>
                          <div className="text-lg font-bold text-gray-900">{pred.windSpeed}km/h</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Gauge className="w-5 h-5 text-gray-500" />
                        <div>
                          <div className="text-xs text-gray-500 font-medium">Pressure</div>
                          <div className="text-lg font-bold text-gray-900">{pred.pressure}hPa</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
