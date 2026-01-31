import { Brain, Zap, Target, TrendingUp } from 'lucide-react';
import { modelPerformanceData } from '../utils/weatherData';

export default function Algorithms() {
  const getColorByAccuracy = (accuracy: number) => {
    if (accuracy >= 90) return 'bg-green-500';
    if (accuracy >= 85) return 'bg-blue-500';
    if (accuracy >= 80) return 'bg-orange-500';
    return 'bg-gray-500';
  };

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
            <Brain className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI Algorithms & Performance
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comparing different machine learning and deep learning models for weather prediction
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {modelPerformanceData.map((model, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {model.name}
                  </h3>
                  <p className="text-gray-600">{model.description}</p>
                </div>
                <Brain className="w-8 h-8 text-blue-600 flex-shrink-0" />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Accuracy</span>
                    <span className="text-lg font-bold text-gray-900">{model.accuracy}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${getColorByAccuracy(model.accuracy)} transition-all duration-500`}
                      style={{ width: `${model.accuracy}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-semibold text-gray-600">RMSE</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{model.rmse}</div>
                  </div>

                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Zap className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-semibold text-gray-600">MAE</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{model.mae}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">LSTM Networks</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Long Short-Term Memory networks excel at time series prediction by capturing long-term dependencies in sequential data.
            </p>
            <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              Best for Time Series
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Random Forest</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Ensemble learning method that builds multiple decision trees and combines their predictions for robust results.
            </p>
            <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              High Accuracy
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">SVM & Regression</h3>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Support Vector Machines and Linear Regression provide baseline predictions and work well with linear patterns.
            </p>
            <div className="flex items-center gap-2 text-green-600 text-sm font-semibold">
              <TrendingUp className="w-4 h-4" />
              Fast Training
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
