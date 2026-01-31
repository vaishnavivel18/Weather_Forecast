import { useState } from 'react';
import { Cloud, Menu, X } from 'lucide-react';
import Hero from './components/Hero';
import WeatherPredictor from './components/WeatherPredictor';
import DataVisualization from './components/DataVisualization';
import Methodology from './components/Methodology';
import Algorithms from './components/Algorithms';
import About from './components/About';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Cloud className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Weather AI</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('predictor')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Predictor
              </button>
              <button
                onClick={() => scrollToSection('visualization')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Analytics
              </button>
              <button
                onClick={() => scrollToSection('methodology')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Methodology
              </button>
              <button
                onClick={() => scrollToSection('algorithms')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Algorithms
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                About
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-blue-600"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('predictor')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Predictor
              </button>
              <button
                onClick={() => scrollToSection('visualization')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Analytics
              </button>
              <button
                onClick={() => scrollToSection('methodology')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Methodology
              </button>
              <button
                onClick={() => scrollToSection('algorithms')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                Algorithms
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg font-medium transition-colors"
              >
                About
              </button>
            </div>
          </div>
        )}
      </nav>

      <div className="pt-16">
        <section id="home">
          <Hero />
        </section>

        <section id="predictor">
          <WeatherPredictor />
        </section>

        <section id="visualization">
          <DataVisualization />
        </section>

        <section id="methodology">
          <Methodology />
        </section>

        <section id="algorithms">
          <Algorithms />
        </section>

        <section id="about">
          <About />
        </section>

        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Cloud className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold">Weather AI Forecasting System</span>
              </div>
              <p className="text-gray-400 mb-6">
                Predicting weather with Machine Learning & Deep Learning
              </p>
              <div className="border-t border-gray-800 pt-6">
                <p className="text-gray-500 text-sm">
                  AI/ML & Deep Learning Project - Weather Forecasting System
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
