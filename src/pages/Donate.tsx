import { useState } from 'react';
import { Heart, CheckCircle, Check } from 'lucide-react';

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [error, setError] = useState('');
  const [selectedContributions, setSelectedContributions] = useState<string[]>([]);
  const [contributionText, setContributionText] = useState('');
  const [barterSubmitted, setBarterSubmitted] = useState(false);

  const presetAmounts = [100, 500, 2000, 5000];

  const contributionOptions = [
    'Volunteering',
    'Content creation',
    'Community support',
    'Feedback & testing',
    'Promotion & outreach',
  ];

  const impactAreas = [
    'Accessibility for all users',
    'Community events & workshops',
    'Meditation & reflection content creation',
    'Mental wellbeing initiatives',
  ];

  const handlePresetClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
    setError('');
  };

  const handleCustomAmountChange = (value: string) => {
    const numericValue = value.replace(/[^\d]/g, '');
    setCustomAmount(numericValue);

    if (numericValue) {
      const amount = parseInt(numericValue);
      if (amount > 0) {
        setSelectedAmount(amount);
        setError('');
      } else {
        setError('Amount must be greater than 0');
        setSelectedAmount(null);
      }
    } else {
      setSelectedAmount(null);
      setError('');
    }
  };

  const handleContinue = () => {
    if (!selectedAmount || selectedAmount <= 0) {
      setError('Please select or enter a valid amount');
      return;
    }
    alert(`Thank you for your support! This is an MVP demo, so no actual payment will be processed.`);
  };

  const toggleContribution = (option: string) => {
    setSelectedContributions((prev) =>
      prev.includes(option) ? prev.filter((c) => c !== option) : [...prev, option]
    );
  };

  const handleBarterSubmit = () => {
    if (selectedContributions.length === 0 && !contributionText.trim()) {
      alert('Please select at least one contribution type or add details.');
      return;
    }
    setBarterSubmitted(true);
    setTimeout(() => setBarterSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
            <Heart className="w-8 h-8 text-teal-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Support Kaal AI
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Your contribution helps us keep this platform accessible and create meaningful
            resources for everyone
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Choose an Amount</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handlePresetClick(amount)}
                className={`py-4 px-4 rounded-xl font-semibold text-lg transition-all ${
                  selectedAmount === amount && !customAmount
                    ? 'bg-teal-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                ₹{amount.toLocaleString('en-IN')}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label htmlFor="custom-amount" className="block text-sm font-medium text-gray-700 mb-2">
              Or enter a custom amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
                ₹
              </span>
              <input
                id="custom-amount"
                type="text"
                inputMode="numeric"
                placeholder="Enter custom amount"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                className={`w-full pl-10 pr-4 py-4 text-lg rounded-xl border ${
                  error ? 'border-red-300' : 'border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent`}
              />
            </div>
            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          </div>

          <button
            onClick={handleContinue}
            disabled={!selectedAmount || selectedAmount <= 0}
            className="w-full bg-teal-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-lg hover:shadow-xl"
          >
            Continue to Donation
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Your Impact</h2>
          <div className="space-y-4">
            {impactAreas.map((area, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 leading-relaxed">{area}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Prefer to contribute in other ways?
          </h2>

          {barterSubmitted && (
            <div className="mb-6 p-4 bg-teal-50 border border-teal-200 rounded-lg">
              <div className="flex items-center space-x-2 text-teal-700">
                <CheckCircle size={20} />
                <span className="font-medium">Thank you! We've received your contribution. We'll be in touch soon.</span>
              </div>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select contribution types:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contributionOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => toggleContribution(option)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg border-2 transition-all text-left ${
                    selectedContributions.includes(option)
                      ? 'border-teal-600 bg-teal-50'
                      : 'border-gray-300 bg-white hover:border-teal-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                      selectedContributions.includes(option)
                        ? 'bg-teal-600 border-teal-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedContributions.includes(option) && (
                      <Check size={14} className="text-white" />
                    )}
                  </div>
                  <span
                    className={`font-medium ${
                      selectedContributions.includes(option)
                        ? 'text-teal-900'
                        : 'text-gray-700'
                    }`}
                  >
                    {option}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="contribution-details" className="block text-sm font-medium text-gray-700 mb-2">
              How would you like to contribute?
            </label>
            <textarea
              id="contribution-details"
              placeholder="Tell us more about your ideas and how you'd like to help..."
              value={contributionText}
              onChange={(e) => setContributionText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
            />
          </div>

          <button
            onClick={handleBarterSubmit}
            className="w-full bg-teal-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-teal-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Submit Contribution
          </button>
        </div>
      </div>
    </div>
  );
}
