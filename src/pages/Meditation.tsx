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
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-12 text-center tracking-tight">
          Today's Meditation
        </h1>

        <div className="bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
          <div className="p-12 sm:p-16">
            <div className="flex flex-col items-center">
              <button className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full border border-gray-200 hover:border-gray-300 transition-colors flex items-center justify-center group mb-8">
                <Play className="w-8 h-8 sm:w-10 sm:h-10 text-gray-700 ml-1" fill="currentColor" />
              </button>

              <div className="flex items-center gap-2 text-gray-500 mb-4">
                <Clock size={16} />
                <span className="text-sm font-medium">5 minutes</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-light text-gray-900 text-center">
                Finding Peace in the Present
              </h2>
            </div>
          </div>

          <div className="px-6 sm:px-8 pb-8">
            <div className="prose max-w-none mb-8">
              <p className="text-gray-600 leading-loose text-base mb-6">
                In the rush of daily life, we often forget to pause and simply be. This meditation
                guides you to reconnect with the present moment, letting go of worries about the
                past and future.
              </p>
              <p className="text-gray-600 leading-loose text-base">
                Find a comfortable position. Close your eyes if you wish. And for the next few
                minutes, allow yourself to rest in the simplicity of just breathing, just being,
                just existing in this moment.
              </p>
            </div>

            <div className="border-t border-gray-200 pt-8 mt-8">
              <h3 className="text-sm font-medium text-gray-400 mb-4 tracking-wide uppercase">
                Benefits
              </h3>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-1 h-1 rounded-full bg-gray-400 mt-2.5"></div>
                    <span className="text-gray-600 text-sm leading-relaxed">{benefit}</span>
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
