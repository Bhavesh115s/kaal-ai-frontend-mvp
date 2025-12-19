import { MessageCircle, Heart, Calendar } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: <MessageCircle className="w-8 h-8 text-teal-600" />,
      title: "Today's Meditation",
      description: "Short daily reflection to slow down and reset",
      action: 'meditation',
    },
    {
      icon: <Calendar className="w-8 h-8 text-teal-600" />,
      title: 'Events (Online & Offline)',
      description: 'Community discussions, talks, and workshops',
      action: 'events',
    },
    {
      icon: <Heart className="w-8 h-8 text-teal-600" />,
      title: 'Support Kaal AI',
      description: 'Help keep the platform accessible for everyone',
      action: 'donate',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16 sm:mb-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
            Your AI Companion for Clarity
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-3xl mx-auto px-4">
            Thoughtful conversations designed to help you reflect and move forward.
          </p>
          <button
            onClick={() => onNavigate('chat')}
            className="inline-flex items-center px-8 py-4 text-base sm:text-lg font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            Talk with AI
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => onNavigate(feature.action)}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 text-left group border border-gray-100"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
