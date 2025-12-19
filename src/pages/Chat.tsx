import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const mockAIResponse = (userMessage: string): string => {
    return `I hear that you're sharing something important with me. ${userMessage.length > 50 ? 'It sounds like there\'s a lot on your mind.' : 'Thank you for opening up.'}

What you're experiencing is completely valid. Sometimes we need space to process our thoughts and feelings without judgment.

Here's a perspective to consider: Every challenge we face is an opportunity to understand ourselves better. The fact that you're taking time to reflect shows strength and self-awareness.

Think of it this way - just as a river flows around obstacles rather than fighting them, we can learn to move with our experiences rather than against them.

A practical step forward: Take a moment each day to check in with yourself. Ask: "What do I need right now?" Sometimes the answer is rest, sometimes it's action, and sometimes it's simply acceptance.

Remember, clarity often comes not from having all the answers, but from being present with the questions.`;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: mockAIResponse(userMessage.content),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {messages.length === 0 && (
            <div className="text-center py-12 sm:py-20">
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3">
                Welcome to Kaal AI
              </h2>
              <p className="text-gray-600 text-base sm:text-lg">
                Share what's on your mind. I'm here to listen and reflect with you.
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`mb-6 flex ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 max-w-full sm:max-w-2xl">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-semibold text-sm">
                      AI
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-800 leading-relaxed whitespace-pre-line break-words">
                        {message.content}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-900 text-white rounded-2xl px-4 py-3 sm:px-5 sm:py-4 max-w-full sm:max-w-xl break-words">
                  <p className="leading-relaxed">{message.content}</p>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="mb-6 flex justify-start">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 max-w-full sm:max-w-2xl">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-semibold text-sm">
                    AI
                  </div>
                  <p className="text-gray-600 italic">Kaal AI is thinking…</p>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-gray-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end space-x-2 sm:space-x-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Share what's on your mind…"
              rows={1}
              className="flex-1 resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-base"
              style={{ minHeight: '48px', maxHeight: '200px' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = Math.min(target.scrollHeight, 200) + 'px';
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="flex-shrink-0 bg-teal-600 text-white p-3 rounded-xl hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
