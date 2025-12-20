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
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-6">
            <Heart className="w-6 h-6 text-gray-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-light text-gray-900 mb-4 tracking-tight">
            Support Kaal AI
          </h1>
          <p className="text-gray-500 leading-relaxed max-w-xl mx-auto">
            Your contribution helps us keep this platform accessible and create meaningful
            resources for everyone
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg border border-gray-100 p-6 sm:p-8 mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-6">Choose an Amount</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handlePresetClick(amount)}
                className={`py-4 px-4 rounded-lg font-medium text-base transition-colors ${
                  selectedAmount === amount && !customAmount
                    ? 'bg-gray-900 text-white'
                    : 'bg-white border border-gray-200 text-gray-900 hover:border-gray-300'
                }`}
              >
                ₹{amount.toLocaleString('en-IN')}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label htmlFor="custom-amount" className="block text-sm font-medium text-gray-500 mb-2">
              Or enter a custom amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-base">
                ₹
              </span>
              <input
                id="custom-amount"
                type="text"
                inputMode="numeric"
                placeholder="Enter custom amount"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 text-base rounded-lg border ${
                  error ? 'border-red-300' : 'border-gray-200'
                } focus:outline-none focus:border-gray-300 transition-colors`}
              />
            </div>
            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          </div>

          <button
            onClick={handleContinue}
            disabled={!selectedAmount || selectedAmount <= 0}
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
          >
            Continue to Donation
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg border border-gray-100 p-6 sm:p-8 mb-8">
          <h2 className="text-sm font-medium text-gray-400 mb-6 tracking-wide uppercase">Your Impact</h2>
          <div className="space-y-4">
            {impactAreas.map((area, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-1 h-1 rounded-full bg-gray-400 mt-2.5"></div>
                <p className="text-gray-600 leading-relaxed text-sm">{area}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg border border-gray-100 p-6 sm:p-8">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Prefer to contribute in other ways?
          </h2>

          {barterSubmitted && (
            <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg">
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} />
                <span className="text-sm">Thank you! We've received your contribution. We'll be in touch soon.</span>
              </div>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-500 mb-3">
              Select contribution types:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {contributionOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => toggleContribution(option)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-colors text-left ${
                    selectedContributions.includes(option)
                      ? 'border-gray-900 bg-white'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center ${
                      selectedContributions.includes(option)
                        ? 'bg-gray-900 border-gray-900'
                        : 'border-gray-300'
                    }`}
                  >
                    {selectedContributions.includes(option) && (
                      <Check size={12} className="text-white" />
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {option}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="contribution-details" className="block text-sm font-medium text-gray-500 mb-2">
              How would you like to contribute?
            </label>
            <textarea
              id="contribution-details"
              placeholder="Tell us more about your ideas and how you'd like to help..."
              value={contributionText}
              onChange={(e) => setContributionText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-gray-300 transition-colors resize-none text-sm"
            />
          </div>

          <button
            onClick={handleBarterSubmit}
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Submit Contribution
          </button>
        </div>
      </div>
    </div>
  );
}
