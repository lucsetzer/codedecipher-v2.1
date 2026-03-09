import { useState, useEffect } from 'react';
import { Lightbulb, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

interface StreamingInsightsProps {
  onComplete?: () => void;
}

export const StreamingInsights = ({ onComplete }: StreamingInsightsProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentSection, setCurrentSection] = useState(0);
  const [showIcon, setShowIcon] = useState(false);

  const fullInsight = {
    sections: [
      {
        icon: 'intro',
        title: 'What this function does',
        text: 'This function helps you calculate the final price when buying multiple items, including tax and discounts.',
      },
      {
        icon: 'check',
        title: 'How it works:',
        items: [
          'Takes the item price and how many you want',
          'Applies any discounts first',
          'Then adds tax to the discounted price',
          'Returns the total amount you\'ll pay',
        ],
      },
      {
        icon: 'alert',
        title: 'Common Mistakes',
        text: 'Don\'t forget that the discount is applied BEFORE tax! Some beginners calculate tax first, which gives wrong results.',
      },
    ],
  };

  const allText = fullInsight.sections.map(section => {
    if (section.items) {
      return `${section.title}\n${section.items.join('\n')}`;
    }
    return `${section.title}\n${section.text}`;
  }).join('\n\n');

  useEffect(() => {
    let index = 0;
    const text = allText;
    
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete?.();
        }, 500);
      }
    }, 20); // Type at ~50 chars per second

    // Show icon animation
    setTimeout(() => setShowIcon(true), 300);

    return () => clearInterval(interval);
  }, [allText, onComplete]);

  // Determine which section we're currently displaying
  useEffect(() => {
    const sections = fullInsight.sections;
    let charCount = 0;
    
    for (let i = 0; i < sections.length; i++) {
      const sectionText = sections[i].items 
        ? `${sections[i].title}\n${sections[i].items!.join('\n')}`
        : `${sections[i].title}\n${sections[i].text}`;
      
      charCount += sectionText.length + 2; // +2 for double newline
      
      if (displayedText.length <= charCount) {
        setCurrentSection(i);
        break;
      }
    }
  }, [displayedText]);

  return (
    <div className="h-full overflow-y-auto px-4 md:px-6 pb-6">
      {/* Streaming indicator */}
      <div className="flex items-center gap-2 mb-6 text-[#0cc0df]">
        <Sparkles size={16} className="animate-pulse" />
        <span className="text-sm font-medium">AI is thinking...</span>
        <div className="flex gap-1 ml-2">
          <div className="w-1 h-1 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-1 h-1 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-1 h-1 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Section 1: Introduction */}
        {displayedText.length > 0 && (
          <div className={`transition-opacity duration-500 ${showIcon ? 'opacity-100' : 'opacity-0'}`}>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Lightbulb size={18} className="text-[#fbbf24]" />
              {fullInsight.sections[0].title}
            </h3>
            <p className="text-[#e0e0e0]">
              {displayedText.split('\n\n')[0]?.split('\n').slice(1).join(' ')}
              {currentSection === 0 && <span className="inline-block w-1 h-4 bg-[#0cc0df] ml-1 animate-pulse" />}
            </p>
          </div>
        )}

        {/* Section 2: How it works */}
        {displayedText.split('\n\n').length > 1 && (
          <div className="space-y-2 animate-fadeIn">
            <h4 className="text-[#0cc0df] font-medium flex items-center gap-2">
              <CheckCircle size={16} />
              {fullInsight.sections[1].title}
            </h4>
            <ul className="space-y-2 text-[#e0e0e0] ml-6">
              {fullInsight.sections[1].items?.map((item, index) => {
                const sectionText = displayedText.split('\n\n')[1] || '';
                const items = sectionText.split('\n').slice(1);
                const isVisible = items.length > index;
                const isCurrentItem = currentSection === 1 && items.length === index + 1;
                
                return isVisible ? (
                  <li key={index} className="list-disc animate-fadeIn">
                    {items[index]}
                    {isCurrentItem && <span className="inline-block w-1 h-4 bg-[#0cc0df] ml-1 animate-pulse" />}
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        )}

        {/* Section 3: Common Mistakes */}
        {displayedText.split('\n\n').length > 2 && (
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4 animate-fadeIn">
            <h4 className="text-orange-400 font-medium flex items-center gap-2 mb-2">
              <AlertCircle size={16} />
              {fullInsight.sections[2].title}
            </h4>
            <p className="text-[#e0e0e0] text-sm">
              {displayedText.split('\n\n')[2]?.split('\n').slice(1).join(' ')}
              {currentSection === 2 && <span className="inline-block w-1 h-4 bg-[#0cc0df] ml-1 animate-pulse" />}
            </p>
          </div>
        )}
      </div>

      {/* Progress indicator */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between text-xs text-[#6b7280]">
          <span>Generating insights</span>
          <span>{Math.round((displayedText.length / allText.length) * 100)}%</span>
        </div>
        <div className="mt-2 bg-white/5 rounded-full h-1 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#0cc0df] to-[#fbbf24] transition-all duration-100"
            style={{ width: `${(displayedText.length / allText.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};