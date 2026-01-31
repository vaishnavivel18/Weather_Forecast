import { Target, CheckCircle, Lightbulb, Database, LineChart, Sparkles } from 'lucide-react';

export default function About() {
  const objectives = [
    'Collect historical weather data from reliable sources',
    'Preprocess and clean the dataset for optimal model performance',
    'Train ML/DL models for accurate weather prediction',
    'Predict temperature, rainfall, and humidity patterns',
    'Visualize results using interactive graphs and dashboards',
    'Improve accuracy using deep learning LSTM networks'
  ];

  const technologies = [
    { name: 'Python', icon: '🐍' },
    { name: 'TensorFlow', icon: '🧠' },
    { name: 'Scikit-learn', icon: '📊' },
    { name: 'Pandas & NumPy', icon: '📈' },
    { name: 'Matplotlib', icon: '📉' },
    { name: 'Jupyter Notebook', icon: '📓' }
  ];

  const applications = [
    {
      icon: '🌾',
      title: 'Agriculture Planning',
      description: 'Helping farmers plan irrigation and crop cycles'
    },
    {
      icon: '🚨',
      title: 'Disaster Management',
      description: 'Early warning systems for severe weather events'
    },
    {
      icon: '🏙️',
      title: 'Urban Planning',
      description: 'Infrastructure development and resource management'
    },
    {
      icon: '✈️',
      title: 'Aviation & Transport',
      description: 'Safe flight planning and route optimization'
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
            <Target className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Project Overview
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            An intelligent system leveraging AI and Deep Learning to predict weather conditions,
            supporting decision-making in agriculture, disaster management, and daily planning
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-3xl p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Aim</h3>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              To design and develop an intelligent weather forecasting system that predicts future
              weather conditions using Machine Learning and Deep Learning algorithms, providing
              accurate forecasts to support critical decision-making processes.
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">Objectives</h3>
            </div>
            <ul className="space-y-3">
              {objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Database className="w-8 h-8 text-blue-600" />
            <h3 className="text-3xl font-bold text-gray-900">Dataset Attributes</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Date', 'Temperature', 'Humidity', 'Rainfall', 'Wind Speed', 'Pressure'].map((attr, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-500 to-sky-500 text-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-2xl font-bold">{attr}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <LineChart className="w-8 h-8 text-blue-600" />
            <h3 className="text-3xl font-bold text-gray-900">Technologies & Tools</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 hover:border-blue-400 rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <div className="text-sm font-semibold text-gray-900">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <h3 className="text-3xl font-bold text-gray-900">Real-World Applications</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((app, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{app.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{app.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
