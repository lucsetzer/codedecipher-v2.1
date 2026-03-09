import { useState, useRef, useEffect } from 'react';
import { Lightbulb, AlertCircle, CheckCircle, TrendingUp, Send, Bot, User, ChevronDown } from 'lucide-react';
import { useSwipeable } from 'react-swipeable';

type ExpertiseLevel = 'Novice' | 'Professional' | 'Architect';
type TabType = 'insights' | 'chat';

interface Message {
  id: number;
  type: 'user' | 'ai';
  text: string;
}

export const InsightsPanel = () => {
  const [activeTab, setActiveTab] = useState<TabType>('insights');
  const [level, setLevel] = useState<ExpertiseLevel>('Novice');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showLevelDropdown, setShowLevelDropdown] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll chat to bottom when new messages arrive
  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeTab]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [inputValue]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      text: inputValue,
    };

    setMessages([...messages, userMessage]);

    // Simulate AI response
    setIsLoading(true);
    setTimeout(() => {
      const aiMessage: Message = {
        id: Date.now(),
        type: 'ai',
        text: "Great question! This function calculates the total price with tax and discount. The key thing to understand is the order of operations: discount is applied first, then tax is calculated on the discounted amount. This is the standard approach in most e-commerce systems.",
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 800);

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const insights = {
    Novice: {
      title: "What this function does",
      content: (
        <div className="space-y-4">
          <p className="text-[#e0e0e0]">
            This function helps you calculate the final price when buying multiple items, including tax and discounts.
          </p>
          <div className="space-y-2">
            <h4 className="text-[#0cc0df] font-medium flex items-center gap-2">
              <CheckCircle size={16} />
              How it works:
            </h4>
            <ul className="space-y-2 text-[#e0e0e0] ml-6">
              <li className="list-disc">Takes the item price and how many you want</li>
              <li className="list-disc">Applies any discounts first</li>
              <li className="list-disc">Then adds tax to the discounted price</li>
              <li className="list-disc">Returns the total amount you'll pay</li>
            </ul>
          </div>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
            <h4 className="text-orange-400 font-medium flex items-center gap-2 mb-2">
              <AlertCircle size={16} />
              Common Mistakes
            </h4>
            <p className="text-[#e0e0e0] text-sm">
              Don't forget that the discount is applied BEFORE tax! Some beginners calculate tax first, which gives wrong results.
            </p>
          </div>
        </div>
      ),
    },
    Professional: {
      title: "Code Analysis",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-[#0cc0df] font-medium">Complexity: Low</h4>
            <div className="flex gap-2">
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#0cc0df] w-[30%]"></div>
              </div>
              <span className="text-sm text-[#e0e0e0]">O(1)</span>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-[#0cc0df] font-medium">Code Quality</h4>
            <ul className="space-y-2 text-[#e0e0e0]">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm">Good input validation</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm">Clear variable names</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle size={16} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm">Consider rounding precision handling</span>
              </li>
            </ul>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <h4 className="text-blue-400 font-medium flex items-center gap-2 mb-2">
              <Lightbulb size={16} />
              Suggestion
            </h4>
            <p className="text-[#e0e0e0] text-sm">
              Add validation for taxRate and discount to ensure they're between 0 and 1.
            </p>
          </div>
        </div>
      ),
    },
    Architect: {
      title: "System Design Considerations",
      content: (
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-[#0cc0df] font-medium flex items-center gap-2">
              <TrendingUp size={16} />
              Scalability Notes
            </h4>
            <p className="text-[#e0e0e0] text-sm">
              Pure function with no side effects - excellent for testing and parallelization. Consider memoization for repeated calculations.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-[#0cc0df] font-medium">Architecture Improvements</h4>
            <ul className="space-y-2 text-[#e0e0e0] text-sm">
              <li className="list-disc ml-4">Extract validation into separate validator service</li>
              <li className="list-disc ml-4">Implement currency-safe decimal arithmetic (e.g., using big.js)</li>
              <li className="list-disc ml-4">Add internationalization support for regional tax rules</li>
              <li className="list-disc ml-4">Consider builder pattern for complex pricing scenarios</li>
            </ul>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
            <h4 className="text-purple-400 font-medium mb-2">Design Pattern</h4>
            <p className="text-[#e0e0e0] text-sm">
              Current: Procedural calculation. Consider Strategy pattern for pluggable tax/discount calculation rules in enterprise contexts.
            </p>
          </div>
        </div>
      ),
    },
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      if (activeTab === 'insights') {
        setActiveTab('chat');
      }
    },
    onSwipedRight: () => {
      if (activeTab === 'chat') {
        setActiveTab('insights');
      }
    },
    delta: 50, // minimum distance traveled to be considered a swipe
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  });

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 md:p-6 pb-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#0cc0df] font-semibold text-sm md:text-base">AI Assistant</h2>
          {/* Mobile Expertise Level Dropdown */}
          {activeTab === 'insights' && (
            <div className="md:hidden relative">
              <button
                onClick={() => setShowLevelDropdown(!showLevelDropdown)}
                className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg text-sm text-[#e0e0e0] border border-white/10"
                style={{ minHeight: '44px' }}
              >
                {level}
                <ChevronDown size={16} className={`transition-transform ${showLevelDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showLevelDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowLevelDropdown(false)}
                  />
                  <div 
                    className="absolute right-0 top-full mt-2 bg-[#152435] border border-white/10 rounded-lg overflow-hidden z-20 shadow-lg"
                    style={{ minWidth: '150px' }}
                  >
                    {(['Novice', 'Professional', 'Architect'] as ExpertiseLevel[]).map((expertiseLevel) => (
                      <button
                        key={expertiseLevel}
                        onClick={() => {
                          setLevel(expertiseLevel);
                          setShowLevelDropdown(false);
                        }}
                        className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                          level === expertiseLevel
                            ? 'bg-[#0cc0df] text-[#1a2b3c]'
                            : 'text-[#e0e0e0] hover:bg-white/10'
                        }`}
                        style={{ minHeight: '44px' }}
                      >
                        {expertiseLevel}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
        
        {/* Tab Navigation with Swipe Indicator */}
        <div className="flex gap-1 border-b border-white/10 mb-4 md:mb-6 relative">
          <button
            onClick={() => setActiveTab('insights')}
            className={`px-4 py-2 text-sm font-medium transition-all relative ${
              activeTab === 'insights'
                ? 'text-[#0cc0df]'
                : 'text-[#6b7280] hover:text-[#e0e0e0]'
            }`}
            style={{ minHeight: '44px' }}
          >
            Insights
            {activeTab === 'insights' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0cc0df]"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-2 text-sm font-medium transition-all relative ${
              activeTab === 'chat'
                ? 'text-[#0cc0df]'
                : 'text-[#6b7280] hover:text-[#e0e0e0]'
            }`}
            style={{ minHeight: '44px' }}
          >
            Chat
            {activeTab === 'chat' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0cc0df]"></div>
            )}
          </button>
          {/* Swipe Hint on Mobile */}
          <div className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 text-[#6b7280] text-xs pr-2">
            Swipe →
          </div>
        </div>
      </div>

      {/* Content with Swipe Support */}
      <div {...swipeHandlers} className="flex-1 overflow-hidden">
        {activeTab === 'insights' ? (
          <div className="h-full overflow-y-auto px-4 md:px-6 pb-6">
            {/* Expertise Level Toggle - Desktop Only */}
            <div className="hidden md:flex bg-white/5 rounded-lg p-1 mb-6">
              {(['Novice', 'Professional', 'Architect'] as ExpertiseLevel[]).map((expertiseLevel) => (
                <button
                  key={expertiseLevel}
                  onClick={() => setLevel(expertiseLevel)}
                  className={`flex-1 py-2 px-3 rounded text-sm font-medium transition-all ${
                    level === expertiseLevel
                      ? 'bg-[#0cc0df] text-[#1a2b3c]'
                      : 'text-[#e0e0e0] hover:bg-white/5'
                  }`}
                  style={{ minHeight: '44px' }}
                >
                  {expertiseLevel}
                </button>
              ))}
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">{insights[level].title}</h3>
              {insights[level].content}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col overflow-hidden">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-4">
              {messages.length === 0 ? (
                <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
                  <Bot size={32} className="text-[#0cc0df] mx-auto mb-3" />
                  <p className="text-[#e0e0e0] mb-2">
                    Ask anything about this code. For example:
                  </p>
                  <p className="text-[#6b7280] text-sm italic">
                    "Explain this function" or "What are the side effects?"
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex items-start gap-3 ${
                        message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: message.type === 'user' ? '#0cc0df' : '#374151',
                        }}
                      >
                        {message.type === 'user' ? (
                          <User size={16} style={{ color: '#1a2b3c' }} />
                        ) : (
                          <Bot size={16} style={{ color: '#0cc0df' }} />
                        )}
                      </div>
                      <div
                        className="rounded-2xl px-4 py-3 max-w-[80%]"
                        style={{
                          backgroundColor: message.type === 'user' ? '#0cc0df' : 'rgba(255, 255, 255, 0.05)',
                          color: message.type === 'user' ? '#1a2b3c' : '#e0e0e0',
                        }}
                      >
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef}></div>
                </div>
              )}
              {/* Loading State */}
              {isLoading && (
                <div className="flex items-start gap-3 mt-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#374151' }}
                  >
                    <Bot size={16} style={{ color: '#0cc0df' }} />
                  </div>
                  <div
                    className="rounded-2xl px-4 py-3"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      color: '#e0e0e0',
                    }}
                  >
                    <div className="flex gap-1 items-center">
                      <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="px-4 md:px-6 pb-6 pt-2 border-t border-white/10">
              <div className="flex items-end gap-2">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-[#e0e0e0] text-sm resize-none focus:outline-none focus:border-[#0cc0df] transition-colors"
                  placeholder="Ask about this code..."
                  rows={1}
                  style={{ maxHeight: '120px', minHeight: '44px' }}
                />
                <button
                  onClick={handleSendMessage}
                  className="p-3 rounded-lg transition-all flex-shrink-0"
                  style={{
                    backgroundColor: inputValue.trim() ? '#0cc0df' : 'rgba(255, 255, 255, 0.05)',
                    color: inputValue.trim() ? '#1a2b3c' : '#6b7280',
                  }}
                  disabled={!inputValue.trim() || isLoading}
                >
                  {isLoading ? (
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.928l3-2.647z"></path>
                    </svg>
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};