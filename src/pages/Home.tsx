import { MessageCircle, Heart, Calendar } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      icon: <MessageCircle className="w-7 h-7 text-gray-600" />,
      title: "Today's Meditation",
      description: "Short daily reflection to slow down and reset",
      action: 'meditation',
    },
    {
      icon: <Calendar className="w-7 h-7 text-gray-600" />,
      title: 'Events (Online & Offline)',
      description: 'Community discussions, talks, and workshops',
      action: 'events',
    },
    {
      icon: <Heart className="w-7 h-7 text-gray-600" />,
      title: 'Support Kaal AI',
      description: 'Help keep the platform accessible for everyone',
      action: 'donate',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center mb-20 sm:mb-32">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-6 tracking-tight">
            Your AI Companion for Clarity
          </h1>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Thoughtful conversations designed to help you reflect and move forward.
          </p>
          <button
            onClick={() => onNavigate('chat')}
            className="inline-flex items-center px-8 py-4 text-base font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-colors"
          >
            Start a Conversation
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => onNavigate(feature.action)}
              className="bg-gray-50 p-8 rounded-lg hover:bg-gray-100 transition-colors text-left group border border-gray-100"
            >
              <div className="mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                {feature.icon}
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
