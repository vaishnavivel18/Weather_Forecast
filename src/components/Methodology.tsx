import { Database, Filter, Cpu, LineChart, CheckCircle, Eye, ArrowRight } from 'lucide-react';

export default function Methodology() {
  const steps = [
    {
      icon: Database,
      title: 'Data Collection',
      description: 'Gathering historical weather data from reliable sources like Kaggle, NOAA, and Weather APIs',
      color: 'bg-blue-500'
    },
    {
      icon: Filter,
      title: 'Data Preprocessing',
      description: 'Cleaning data, filling missing values, and normalizing attributes for optimal model performance',
      color: 'bg-green-500'
    },
    {
      icon: Cpu,
      title: 'Feature Selection',
      description: 'Identifying key weather attributes that impact prediction accuracy',
      color: 'bg-orange-500'
    },
    {
      icon: LineChart,
      title: 'Model Training',
      description: 'Training ML/DL models including LSTM, Random Forest, SVM, and Linear Regression',
      color: 'bg-red-500'
    },
    {
      icon: CheckCircle,
      title: 'Prediction',
      description: 'Generating weather forecasts based on trained models and historical patterns',
      color: 'bg-teal-500'
    },
    {
      icon: Eye,
      title: 'Visualization',
      description: 'Presenting results through interactive graphs and comprehensive dashboards',
      color: 'bg-sky-500'
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
            <LineChart className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Methodology & Process Flow
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A systematic approach to weather forecasting using AI and Machine Learning
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-green-200 to-sky-200 transform -translate-y-1/2 hidden lg:block"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative"
                >
                  <div className="absolute -top-4 left-6">
                    <div className={`${step.color} w-12 h-12 rounded-xl flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="pt-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl font-bold text-gray-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 hidden lg:block">
                      <ArrowRight className="w-8 h-8 text-blue-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-600 to-sky-600 rounded-3xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-6 text-center">System Architecture</h3>
          <div className="flex flex-wrap items-center justify-center gap-4 text-center">
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold">
              Input Data
            </div>
            <ArrowRight className="w-6 h-6" />
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold">
              Preprocessing
            </div>
            <ArrowRight className="w-6 h-6" />
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold">
              Feature Engineering
            </div>
            <ArrowRight className="w-6 h-6" />
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold">
              AI Models
            </div>
            <ArrowRight className="w-6 h-6" />
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold">
              Predictions
            </div>
            <ArrowRight className="w-6 h-6" />
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl font-semibold">
              Visualization
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
