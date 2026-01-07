import { Award, ClipboardCheck } from 'lucide-react';

interface PsychologistProps {
  onNavigate: (page: string) => void;
}

interface Psychologist {
  id: string;
  name: string;
  role: string;
  description: string;
  specialization: string;
}

export default function Psychologist({ onNavigate }: PsychologistProps) {
  const psychologists: Psychologist[] = [
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      role: 'Clinical Psychologist',
      description:
        'Specializing in cognitive behavioral therapy and mindfulness-based stress reduction',
      specialization: 'Anxiety, Depression, Stress Management',
    },
    {
      id: '2',
      name: 'Dr. Rajesh Kumar',
      role: 'Mental Wellness Expert',
      description: 'Focused on holistic approaches to mental health and emotional well-being',
      specialization: 'Emotional Wellness, Life Transitions',
    },
    {
      id: '3',
      name: 'Dr. Anita Desai',
      role: 'Counseling Psychologist',
      description: 'Expert in relationship counseling and personal growth strategies',
      specialization: 'Relationships, Self-Discovery, Personal Growth',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-4 tracking-tight">
            Professional Support
          </h1>
          <p className="text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Connect with experienced mental health professionals dedicated to your well-being
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg border border-gray-100 p-8 mb-12">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0">
              <ClipboardCheck className="w-6 h-6 text-gray-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium text-gray-900 mb-2">
                Mental Wellness Assessment
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                Take a brief, confidential assessment to better understand your emotional well-being.
                This is not a diagnosis, but a reflection tool to help guide your journey.
              </p>
              <button
                onClick={() => onNavigate('quiz')}
                className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-medium text-gray-400 mb-6 tracking-wide uppercase">
            Our Professionals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {psychologists.map((psychologist) => (
              <div
                key={psychologist.id}
                className="bg-gray-50 rounded-lg border border-gray-100 p-6 hover:bg-white hover:border-gray-200 transition-colors"
              >
                <div className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-gray-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-1">
                  {psychologist.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{psychologist.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {psychologist.description}
                </p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs font-medium text-gray-400 mb-1">SPECIALIZATION</p>
                  <p className="text-sm text-gray-600">{psychologist.specialization}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
