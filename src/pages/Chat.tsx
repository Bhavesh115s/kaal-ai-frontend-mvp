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
    <div className="flex flex-col h-screen bg-white">
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {messages.length === 0 && (
            <div className="text-center py-20 sm:py-32">
              <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-4 tracking-tight">
                I'm here to listen
              </h2>
              <p className="text-gray-500 text-base leading-relaxed max-w-md mx-auto">
                Share whatever is on your mind. There's no rush, no judgment.
              </p>
            </div>
          )}

          <div className="space-y-8">
            {messages.map((message) => (
              <div key={message.id}>
                {message.role === 'user' ? (
                  <div className="flex justify-end">
                    <div className="bg-gray-100 rounded-lg px-5 py-3 max-w-lg">
                      <p className="text-gray-900 leading-relaxed">{message.content}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-start">
                    <div className="max-w-xl">
                      <div className="text-xs font-medium text-gray-400 mb-3 tracking-wide">
                        KAAL AI
                      </div>
                      <div className="prose prose-sm max-w-none">
                        <p className="text-gray-700 leading-loose whitespace-pre-line">
                          {message.content}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-xl">
                  <div className="text-xs font-medium text-gray-400 mb-3 tracking-wide">
                    KAAL AI
                  </div>
                  <p className="text-gray-400 text-sm">Reflecting...</p>
                </div>
              </div>
            )}
          </div>

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-gray-100 bg-white px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-end gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="What's on your mind?"
              rows={1}
              className="flex-1 resize-none rounded-lg border border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-300 text-base leading-relaxed transition-colors"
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
              className="flex-shrink-0 bg-gray-900 text-white p-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
