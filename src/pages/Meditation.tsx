import { Play, Clock, CheckCircle } from 'lucide-react';

export default function Meditation() {
  const benefits = [
    'Reduces stress and anxiety',
    'Improves focus and clarity',
    'Enhances emotional well-being',
    'Promotes better sleep',
    'Increases self-awareness',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8 sm:mb-12 text-center">
          Today's Meditation
        </h1>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 sm:p-12">
            <div className="flex flex-col items-center">
              <button className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center group hover:scale-105 mb-6">
                <Play className="w-8 h-8 sm:w-10 sm:h-10 text-teal-600 ml-1" fill="currentColor" />
              </button>

              <div className="flex items-center space-x-2 text-gray-700 mb-4">
                <Clock size={18} />
                <span className="text-base sm:text-lg font-medium">5 minutes</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 text-center">
                Finding Peace in the Present
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="prose max-w-none mb-8">
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">
                In the rush of daily life, we often forget to pause and simply be. This meditation
                guides you to reconnect with the present moment, letting go of worries about the
                past and future.
              </p>
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                Find a comfortable position. Close your eyes if you wish. And for the next few
                minutes, allow yourself to rest in the simplicity of just breathing, just being,
                just existing in this moment.
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                Benefits of Daily Meditation
              </h3>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
