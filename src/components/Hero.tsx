import { CloudRain, Brain, TrendingUp } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 blur-3xl opacity-30 rounded-full"></div>
              <CloudRain className="relative w-20 h-20 text-blue-600" strokeWidth={1.5} />
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Weather Forecasting
            <span className="block text-blue-600 mt-2">AI & Deep Learning System</span>
          </h1>

          <p className="mt-6 text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Predicting future weather conditions using Machine Learning and Deep Learning techniques
            for accurate temperature, humidity, rainfall, and wind speed forecasts.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <Brain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">ML & Deep Learning</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Powered by LSTM, Random Forest, and advanced algorithms
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <TrendingUp className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">94.5% Accuracy</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                High-precision forecasts using historical pattern analysis
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CloudRain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Real-time Predictions</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Instant weather forecasts for better planning and decisions
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
    </div>
  );
}
