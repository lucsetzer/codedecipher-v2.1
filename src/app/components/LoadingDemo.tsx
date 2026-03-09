import { useState } from 'react';
import { LoadingStates } from './LoadingStates';
import { CodeSkeleton } from './CodeSkeleton';
import { StreamingInsights } from './StreamingInsights';
import { FileTree } from './FileTree';
import { CodePanel } from './CodePanel';
import { InsightsPanel } from './InsightsPanel';

type DemoStage = 'loading' | 'skeleton' | 'streaming' | 'complete';

export const LoadingDemo = () => {
  const [stage, setStage] = useState<DemoStage>('loading');

  if (stage === 'loading') {
    return <LoadingStates onComplete={() => setStage('skeleton')} />;
  }

  if (stage === 'skeleton') {
    // Show the layout with skeleton screens
    setTimeout(() => setStage('streaming'),500);
    
    return (
      <div className="h-screen flex flex-col overflow-hidden bg-[#1a2b3c]" style={{ fontFamily: 'Inter, sans-serif' }}>
        {/* Header */}
        <header 
          className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)', minHeight: '64px' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[#fbbf24] rounded animate-pulse" />
            <h1 className="text-lg md:text-2xl font-bold text-white">CodeDecipher</h1>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#0cc0df]" />
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar with animated file tree loading */}
          <aside 
            className="block w-[20%] border-r overflow-hidden"
            style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: '#152435' }}
          >
            <div className="p-4 space-y-2 animate-pulse">
              <div className="h-4 bg-white/10 rounded w-3/4" />
              <div className="ml-4 space-y-2">
                <div className="h-3 bg-white/5 rounded w-5/6" />
                <div className="h-3 bg-white/5 rounded w-4/6" />
                <div className="h-3 bg-white/5 rounded w-full" />
              </div>
              <div className="h-4 bg-white/10 rounded w-2/3 mt-4" />
              <div className="ml-4 space-y-2">
                <div className="h-3 bg-white/5 rounded w-4/6" />
                <div className="h-3 bg-white/5 rounded w-3/6" />
              </div>
            </div>
          </aside>

          {/* Code Panel Skeleton */}
          <main className="flex-1 overflow-hidden" style={{ backgroundColor: '#1a2b3c' }}>
            <CodeSkeleton />
          </main>

          {/* Insights Panel with message */}
          <aside 
            className="w-[30%] border-l overflow-hidden block"
            style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: '#152435' }}
          >
            <div className="p-6">
              <h2 className="text-[#0cc0df] font-semibold mb-4">AI Assistant</h2>
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-[#0cc0df]/20 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-[#0cc0df] border-t-transparent rounded-full animate-spin" />
                  </div>
                </div>
                <p className="text-[#e0e0e0] text-sm">
                  Analyzing code patterns...
                </p>
                <div className="flex justify-center gap-1 mt-3">
                  <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  if (stage === 'streaming') {
    // Show the layout with streaming insights
    return (
      <div className="h-screen flex flex-col overflow-hidden bg-[#1a2b3c]" style={{ fontFamily: 'Inter, sans-serif' }}>
        {/* Header */}
        <header 
          className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)', minHeight: '64px' }}
        >
          <div className="flex items-center gap-3">
            <div className="text-2xl" style={{ color: '#fbbf24' }}>💡</div>
            <h1 className="text-lg md:text-2xl font-bold text-white">CodeDecipher</h1>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#0cc0df] flex items-center justify-center font-semibold text-[#1a2b3c]">
            JD
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <aside 
            className="hidden md:block w-[20%] border-r overflow-hidden"
            style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: '#152435' }}
          >
            <FileTree />
          </aside>

          {/* Code Panel */}
          <main className="flex-1 overflow-hidden" style={{ backgroundColor: '#1a2b3c' }}>
            <CodePanel />
          </main>

          {/* Insights Panel with Streaming */}
          <aside 
            className="w-[30%] border-l overflow-hidden hidden md:flex flex-col"
            style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: '#152435' }}
          >
            <div className="p-4 md:p-6 pb-0">
              <h2 className="text-[#0cc0df] font-semibold text-sm md:text-base mb-4">AI Assistant</h2>
              <div className="flex gap-1 border-b border-white/10 mb-4 md:mb-6">
                <button className="px-4 py-2 text-sm font-medium text-[#0cc0df] relative">
                  Insights
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0cc0df]"></div>
                </button>
                <button className="px-4 py-2 text-sm font-medium text-[#6b7280]">
                  Chat
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <StreamingInsights onComplete={() => setStage('complete')} />
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Complete stage - show full dashboard
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#1a2b3c]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <header 
        className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4 border-b"
        style={{ borderColor: 'rgba(255, 255, 255, 0.1)', minHeight: '64px' }}
      >
        <div className="flex items-center gap-3">
          <div className="text-2xl" style={{ color: '#fbbf24' }}>💡</div>
          <h1 className="text-lg md:text-2xl font-bold text-white">CodeDecipher</h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Restart Demo Button */}
          <button
            onClick={() => setStage('loading')}
            className="px-4 py-2 bg-[#0cc0df] hover:bg-[#0bb0c9] text-[#1a2b3c] rounded text-sm font-medium transition-colors"
            style={{ minHeight: '44px' }}
          >
            🔄 Replay Loading
          </button>
          <div className="w-10 h-10 rounded-full bg-[#0cc0df] flex items-center justify-center font-semibold text-[#1a2b3c]">
            JD
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside 
          className="block w-[20%] border-r overflow-hidden"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: '#152435' }}
        >
          <FileTree />
        </aside>

        {/* Code Panel */}
        <main className="flex-1 overflow-hidden" style={{ backgroundColor: '#1a2b3c' }}>
          <CodePanel />
        </main>

        {/* Insights Panel */}
        <aside 
          className="w-[30%] border-l overflow-hidden block"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)', backgroundColor: '#152435' }}
        >
          <InsightsPanel />
        </aside>
      </div>
    </div>
  );
};