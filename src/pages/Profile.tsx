import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, LogOut, FileText } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ProfileProps {
  onNavigate: (page: string) => void;
}

interface QuizResult {
  id: string;
  quiz_type: string;
  score: number;
  result_summary: string;
  created_at: string;
}

export default function Profile({ onNavigate }: ProfileProps) {
  const { user, signOut } = useAuth();
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuizHistory();
  }, []);

  const loadQuizHistory = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('quiz_results')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setQuizHistory(data);
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    await signOut();
    onNavigate('login');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-12 text-center tracking-tight">
          Profile
        </h1>

        <div className="bg-gray-50 rounded-lg border border-gray-100 p-8 mb-8">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 bg-white rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-gray-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-medium text-gray-900 mb-4">
                {user?.user_metadata?.name || 'User'}
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail size={16} />
                  <span className="text-sm">{user?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Calendar size={16} />
                  <span className="text-sm">
                    Joined {user?.created_at ? formatDate(user.created_at) : 'Recently'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg border border-gray-100 p-8">
          <h2 className="text-lg font-medium text-gray-900 mb-6 flex items-center gap-2">
            <FileText size={20} />
            Mental Quiz History
          </h2>

          {loading ? (
            <p className="text-gray-500 text-sm">Loading...</p>
          ) : quizHistory.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No quizzes completed yet</p>
              <button
                onClick={() => onNavigate('psychologist')}
                className="text-gray-900 font-medium text-sm hover:underline"
              >
                Take your first assessment
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {quizHistory.map((quiz) => (
                <div
                  key={quiz.id}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 text-sm capitalize">
                      {quiz.quiz_type.replace('_', ' ')}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {formatDate(quiz.created_at)}
                    </span>
                  </div>
                  {quiz.result_summary && (
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {quiz.result_summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
