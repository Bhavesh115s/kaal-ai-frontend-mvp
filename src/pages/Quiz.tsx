import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { CheckCircle, ArrowRight } from 'lucide-react';

interface QuizProps {
  onNavigate: (page: string) => void;
}

interface Question {
  id: number;
  question: string;
  options: { value: number; label: string }[];
}

interface QuizAnswer {
  questionId: number;
  question: string;
  answer: string;
  value: number;
}

export default function Quiz({ onNavigate }: QuizProps) {
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: 'Over the past two weeks, how often have you felt down or hopeless?',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' },
      ],
    },
    {
      id: 2,
      question: 'How often have you felt nervous, anxious, or on edge?',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' },
      ],
    },
    {
      id: 3,
      question: 'How well have you been able to enjoy your usual activities?',
      options: [
        { value: 0, label: 'Just as much as usual' },
        { value: 1, label: 'A little less than usual' },
        { value: 2, label: 'Much less than usual' },
        { value: 3, label: 'Not at all' },
      ],
    },
    {
      id: 4,
      question: 'How would you rate your sleep quality recently?',
      options: [
        { value: 0, label: 'Very good' },
        { value: 1, label: 'Fairly good' },
        { value: 2, label: 'Fairly poor' },
        { value: 3, label: 'Very poor' },
      ],
    },
    {
      id: 5,
      question: 'How often have you felt overwhelmed by daily responsibilities?',
      options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Sometimes' },
        { value: 2, label: 'Often' },
        { value: 3, label: 'Almost always' },
      ],
    },
    {
      id: 6,
      question: 'How satisfied are you with your relationships and social connections?',
      options: [
        { value: 0, label: 'Very satisfied' },
        { value: 1, label: 'Somewhat satisfied' },
        { value: 2, label: 'Not very satisfied' },
        { value: 3, label: 'Not satisfied at all' },
      ],
    },
  ];

  const handleAnswer = (option: { value: number; label: string }) => {
    const newAnswer: QuizAnswer = {
      questionId: questions[currentQuestion].id,
      question: questions[currentQuestion].question,
      answer: option.label,
      value: option.value,
    };

    const updatedAnswers = [...answers];
    const existingIndex = updatedAnswers.findIndex(
      (a) => a.questionId === questions[currentQuestion].id
    );

    if (existingIndex >= 0) {
      updatedAnswers[existingIndex] = newAnswer;
    } else {
      updatedAnswers.push(newAnswer);
    }

    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      setTimeout(() => {
        handleSubmit(updatedAnswers);
      }, 300);
    }
  };

  const handleSubmit = async (finalAnswers: QuizAnswer[]) => {
    const totalScore = finalAnswers.reduce((sum, answer) => sum + answer.value, 0);
    const maxScore = questions.length * 3;
    const percentage = (totalScore / maxScore) * 100;

    let resultSummary = '';
    if (percentage < 25) {
      resultSummary =
        'Your responses suggest you are managing well. Continue nurturing your mental wellness through self-care and mindfulness.';
    } else if (percentage < 50) {
      resultSummary =
        'You may be experiencing some challenges. Consider exploring stress-reduction techniques and reaching out for support when needed.';
    } else if (percentage < 75) {
      resultSummary =
        'Your responses indicate you might benefit from additional support. Speaking with a mental health professional could be helpful.';
    } else {
      resultSummary =
        'Your responses suggest significant distress. We strongly encourage you to reach out to a mental health professional for personalized support.';
    }

    if (user) {
      await supabase.from('quiz_results').insert({
        user_id: user.id,
        quiz_type: 'mental_wellness',
        questions_answered: finalAnswers,
        score: totalScore,
        result_summary: resultSummary,
      });
    }

    setShowResults(true);
    setSubmitted(true);
  };

  const getSelectedAnswer = () => {
    return answers.find((a) => a.questionId === questions[currentQuestion].id);
  };

  if (showResults) {
    const totalScore = answers.reduce((sum, answer) => sum + answer.value, 0);
    const maxScore = questions.length * 3;
    const percentage = (totalScore / maxScore) * 100;

    let resultSummary = '';
    if (percentage < 25) {
      resultSummary =
        'Your responses suggest you are managing well. Continue nurturing your mental wellness through self-care and mindfulness.';
    } else if (percentage < 50) {
      resultSummary =
        'You may be experiencing some challenges. Consider exploring stress-reduction techniques and reaching out for support when needed.';
    } else if (percentage < 75) {
      resultSummary =
        'Your responses indicate you might benefit from additional support. Speaking with a mental health professional could be helpful.';
    } else {
      resultSummary =
        'Your responses suggest significant distress. We strongly encourage you to reach out to a mental health professional for personalized support.';
    }

    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6">
              <CheckCircle className="w-8 h-8 text-gray-600" />
            </div>
            <h1 className="text-3xl font-light text-gray-900 mb-4 tracking-tight">
              Assessment Complete
            </h1>
            <p className="text-gray-500">Thank you for taking the time to reflect</p>
          </div>

          <div className="bg-gray-50 rounded-lg border border-gray-100 p-8 mb-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Your Reflection</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{resultSummary}</p>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-500 leading-relaxed">
                This assessment is a reflection tool and not a medical diagnosis. For personalized
                support, please consult with a qualified mental health professional.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onNavigate('profile')}
              className="flex-1 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              View Profile
            </button>
            <button
              onClick={() => onNavigate('psychologist')}
              className="flex-1 bg-white border border-gray-200 text-gray-900 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Explore Professionals
            </button>
          </div>
        </div>
      </div>
    );
  }

  const selectedAnswer = getSelectedAnswer();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1">
            <div
              className="bg-gray-900 h-1 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-8 leading-relaxed">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  selectedAnswer?.answer === option.label
                    ? 'border-gray-900 bg-gray-50'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">{option.label}</span>
                  <ArrowRight
                    size={16}
                    className={`text-gray-400 ${
                      selectedAnswer?.answer === option.label ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-400">
            Your responses are confidential and will help guide your wellness journey
          </p>
        </div>
      </div>
    </div>
  );
}
