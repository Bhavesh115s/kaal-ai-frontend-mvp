import { Calendar, Clock, MapPin, Monitor } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location?: string;
  type: 'online' | 'in-person';
}

export default function Events() {
  const onlineEvents: Event[] = [
    {
      id: '1',
      title: 'Mindful Living Workshop',
      description: 'Learn practical techniques to bring mindfulness into your daily routine',
      date: 'January 15, 2025',
      time: '6:00 PM - 7:30 PM IST',
      type: 'online',
    },
    {
      id: '2',
      title: 'Community Discussion: Finding Purpose',
      description: 'An open conversation about discovering meaning and direction in life',
      date: 'January 20, 2025',
      time: '7:00 PM - 8:30 PM IST',
      type: 'online',
    },
    {
      id: '3',
      title: 'Guided Group Meditation',
      description: 'Join us for a collective meditation experience',
      date: 'January 25, 2025',
      time: '8:00 AM - 8:45 AM IST',
      type: 'online',
    },
  ];

  const inPersonEvents: Event[] = [
    {
      id: '4',
      title: 'Clarity & Connection Meetup',
      description: 'Connect with others on a journey of self-discovery and growth',
      date: 'February 5, 2025',
      time: '4:00 PM - 6:00 PM',
      location: 'Mumbai, Maharashtra',
      type: 'in-person',
    },
    {
      id: '5',
      title: 'Reflective Dialogue Series',
      description: 'Deep conversations on life, meaning, and personal transformation',
      date: 'February 12, 2025',
      time: '5:00 PM - 7:00 PM',
      location: 'Bangalore, Karnataka',
      type: 'in-person',
    },
  ];

  const EventCard = ({ event }: { event: Event }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-semibold text-gray-900 flex-1">{event.title}</h3>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            event.type === 'online'
              ? 'bg-teal-100 text-teal-700'
              : 'bg-blue-100 text-blue-700'
          }`}
        >
          {event.type === 'online' ? (
            <>
              <Monitor size={12} className="mr-1" />
              Online
            </>
          ) : (
            <>
              <MapPin size={12} className="mr-1" />
              In-Person
            </>
          )}
        </span>
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed">{event.description}</p>

      <div className="space-y-2 text-sm text-gray-700">
        <div className="flex items-center space-x-2">
          <Calendar size={16} className="text-gray-500" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock size={16} className="text-gray-500" />
          <span>{event.time}</span>
        </div>
        {event.location && (
          <div className="flex items-center space-x-2">
            <MapPin size={16} className="text-gray-500" />
            <span>{event.location}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 text-center">
          Events
        </h1>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Join our community for meaningful conversations, workshops, and shared experiences
        </p>

        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <Monitor className="mr-2 text-teal-600" size={24} />
            Online Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {onlineEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <MapPin className="mr-2 text-blue-600" size={24} />
            In-Person Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inPersonEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
