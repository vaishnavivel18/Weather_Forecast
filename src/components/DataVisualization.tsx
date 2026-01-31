import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Activity } from 'lucide-react';
import { generateHistoricalData } from '../utils/weatherData';
import { WeatherData } from '../types/weather';

export default function DataVisualization() {
  const [historicalData, setHistoricalData] = useState<WeatherData[]>([]);

  useEffect(() => {
    setHistoricalData(generateHistoricalData(30));
  }, []);

  const getMaxValue = (data: number[]) => Math.max(...data);
  const getMinValue = (data: number[]) => Math.min(...data);
  const getAverage = (data: number[]) => data.reduce((a, b) => a + b, 0) / data.length;

  const temperatures = historicalData.map(d => d.temperature);
  const humidities = historicalData.map(d => d.humidity);
  const rainfalls = historicalData.map(d => d.rainfall);

  const renderMiniChart = (data: number[], color: string) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    return (
      <div className="flex items-end gap-1 h-16">
        {data.slice(-15).map((value, index) => {
          const height = ((value - min) / range) * 100;
          return (
            <div
              key={index}
              className={`flex-1 ${color} rounded-t transition-all duration-300 hover:opacity-80`}
              style={{ height: `${height}%` }}
            ></div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Data Visualization & Analytics
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real-time analysis of historical weather patterns and trends
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Temperature Trends</h3>
              <Activity className="w-6 h-6 text-red-500" />
            </div>

            {renderMiniChart(temperatures, 'bg-red-500')}

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs text-gray-500 font-medium">Max</div>
                <div className="text-lg font-bold text-gray-900">
                  {getMaxValue(temperatures).toFixed(1)}°C
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Avg</div>
                <div className="text-lg font-bold text-gray-900">
                  {getAverage(temperatures).toFixed(1)}°C
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Min</div>
                <div className="text-lg font-bold text-gray-900">
                  {getMinValue(temperatures).toFixed(1)}°C
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Humidity Levels</h3>
              <Activity className="w-6 h-6 text-blue-500" />
            </div>

            {renderMiniChart(humidities, 'bg-blue-500')}

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs text-gray-500 font-medium">Max</div>
                <div className="text-lg font-bold text-gray-900">
                  {getMaxValue(humidities).toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Avg</div>
                <div className="text-lg font-bold text-gray-900">
                  {getAverage(humidities).toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Min</div>
                <div className="text-lg font-bold text-gray-900">
                  {getMinValue(humidities).toFixed(1)}%
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Rainfall Patterns</h3>
              <Activity className="w-6 h-6 text-sky-500" />
            </div>

            {renderMiniChart(rainfalls, 'bg-sky-500')}

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs text-gray-500 font-medium">Max</div>
                <div className="text-lg font-bold text-gray-900">
                  {getMaxValue(rainfalls).toFixed(1)}mm
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Avg</div>
                <div className="text-lg font-bold text-gray-900">
                  {getAverage(rainfalls).toFixed(1)}mm
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Min</div>
                <div className="text-lg font-bold text-gray-900">
                  {getMinValue(rainfalls).toFixed(1)}mm
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900">Dataset Overview</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {historicalData.length}
              </div>
              <div className="text-sm text-gray-600 font-medium">Data Points</div>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-xl">
              <div className="text-3xl font-bold text-green-600 mb-2">6</div>
              <div className="text-sm text-gray-600 font-medium">Attributes</div>
            </div>

            <div className="text-center p-4 bg-red-50 rounded-xl">
              <div className="text-3xl font-bold text-red-600 mb-2">
                {getAverage(temperatures).toFixed(0)}°C
              </div>
              <div className="text-sm text-gray-600 font-medium">Avg Temp</div>
            </div>

            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {getAverage(humidities).toFixed(0)}%
              </div>
              <div className="text-sm text-gray-600 font-medium">Avg Humidity</div>
            </div>

            <div className="text-center p-4 bg-sky-50 rounded-xl">
              <div className="text-3xl font-bold text-sky-600 mb-2">
                {getAverage(rainfalls).toFixed(1)}mm
              </div>
              <div className="text-sm text-gray-600 font-medium">Avg Rainfall</div>
            </div>

            <div className="text-center p-4 bg-teal-50 rounded-xl">
              <div className="text-3xl font-bold text-teal-600 mb-2">4</div>
              <div className="text-sm text-gray-600 font-medium">AI Models</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
