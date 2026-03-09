import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons';
import { FileCode, Folder, CheckCircle, Loader } from 'lucide-react';

type LoadingStage = 'url' | 'analyzing' | 'files' | 'complete';

interface LoadingStatesProps {
  onComplete?: () => void;
}

export const LoadingStates = ({ onComplete }: LoadingStatesProps) => {
  const [stage, setStage] = useState<LoadingStage>('url');
  const [progress, setProgress] = useState(0);
  const [loadedFiles, setLoadedFiles] = useState<string[]>([]);
  
  const files = [
    'src/utils/calculateTotal.js',
    'src/components/Header.js',
    'src/components/Footer.js',
    'src/index.js',
    'package.json',
    'README.md',
  ];

  useEffect(() => {
    // Stage 1: Pasting URL (2s)
    const timer1 = setTimeout(() => {
      setStage('analyzing');
    }, 2000);

    // Stage 2: Analyzing (3s with progress)
    const timer2 = setTimeout(() => {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
    }, 2000);

    // Stage 3: Loading files (starts at 5s)
    const timer3 = setTimeout(() => {
      setStage('files');
      
      // Add files one by one
      files.forEach((file, index) => {
        setTimeout(() => {
          setLoadedFiles((prev) => [...prev, file]);
        }, index * 400);
      });
    }, [stage]);

    // Stage 4: Complete (at 7.5s)
    const timer4 = setTimeout(() => {
      setStage('complete');
      setTimeout(() => {
        onComplete?.();
      }, 1000);
    }, 7500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="h-screen flex items-center justify-center bg-[#1a2b3c]">
      <div className="max-w-md w-full mx-4">
        {/* Animated Lightbulb */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* Glowing rings */}
            <div 
              className="absolute inset-0 rounded-full animate-ping"
              style={{ 
                background: 'radial-gradient(circle, rgba(251, 191, 36, 0.4) 0%, rgba(251, 191, 36, 0) 70%)',
                animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
              }}
            />
            <div 
              className="absolute inset-0 rounded-full"
              style={{ 
                background: 'radial-gradient(circle, rgba(251, 191, 36, 0.2) 0%, rgba(251, 191, 36, 0) 70%)',
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              }}
            />
            
            {/* Lightbulb icon */}
            <div className="relative">
              <FontAwesomeIcon 
                icon={faLightbulb} 
                className="text-6xl"
                style={{ 
                  color: '#fbbf24',
                  filter: 'drop-shadow(0 0 20px rgba(251, 191, 36, 0.5))',
                  animation: stage === 'complete' ? 'none' : 'bounce 1s ease-in-out infinite',
                }} 
              />
            </div>
          </div>
        </div>

        {/* Stage-specific content */}
        <div className="bg-[#152435] rounded-xl p-6 border border-white/10 shadow-2xl">
          {stage === 'url' && (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-3">
                Pasting repo URL...
              </h2>
              <p className="text-[#6b7280] text-sm mb-4">
                Fetching your codebase from the interwebs
              </p>
              <div className="flex justify-center gap-1">
                <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-[#0cc0df] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}

          {stage === 'analyzing' && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-3">
                Analyzing code structure...
              </h2>
              <p className="text-[#6b7280] text-sm mb-4">
                Teaching AI to read JavaScript (it's a slow learner)
              </p>
              
              {/* Progress bar */}
              <div className="bg-white/5 rounded-full h-2 overflow-hidden mb-3">
                <div 
                  className="h-full bg-gradient-to-r from-[#0cc0df] to-[#fbbf24] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-right text-[#0cc0df] text-sm font-medium">
                {progress}%
              </div>

              {/* Fun messages */}
              <div className="mt-4 space-y-2">
                {progress > 20 && (
                  <div className="flex items-center gap-2 text-[#e0e0e0] text-sm opacity-0 animate-fadeIn">
                    <CheckCircle size={16} className="text-green-400" />
                    <span>Parsing syntax trees</span>
                  </div>
                )}
                {progress > 50 && (
                  <div className="flex items-center gap-2 text-[#e0e0e0] text-sm opacity-0 animate-fadeIn">
                    <CheckCircle size={16} className="text-green-400" />
                    <span>Identifying patterns</span>
                  </div>
                )}
                {progress > 80 && (
                  <div className="flex items-center gap-2 text-[#e0e0e0] text-sm opacity-0 animate-fadeIn">
                    <CheckCircle size={16} className="text-green-400" />
                    <span>Brewing insights</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {stage === 'files' && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-3">
                Building file tree...
              </h2>
              <p className="text-[#6b7280] text-sm mb-4">
                Organizing {files.length} files (Marie Kondo would be proud)
              </p>
              
              <div className="space-y-2">
                {files.map((file, index) => {
                  const isLoaded = loadedFiles.includes(file);
                  const isLoading = loadedFiles.length === index;
                  
                  return (
                    <div
                      key={file}
                      className={`flex items-center gap-2 transition-all duration-300 ${
                        isLoaded ? 'opacity-100' : 'opacity-30'
                      }`}
                    >
                      {isLoaded ? (
                        <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                      ) : isLoading ? (
                        <Loader size={16} className="text-[#0cc0df] flex-shrink-0 animate-spin" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-white/20 flex-shrink-0" />
                      )}
                      
                      {file.includes('/') ? (
                        <Folder size={14} className="text-[#fbbf24] flex-shrink-0" />
                      ) : (
                        <FileCode size={14} className="text-[#0cc0df] flex-shrink-0" />
                      )}
                      
                      <span className={`text-sm ${isLoaded ? 'text-[#e0e0e0]' : 'text-[#6b7280]'}`}>
                        {file}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {stage === 'complete' && (
            <div className="text-center">
              <div className="mb-4">
                <div className="w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={32} className="text-green-400" />
                </div>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">
                Analysis complete! 🎉
              </h2>
              <p className="text-[#6b7280] text-sm">
                Ready to decode your masterpiece
              </p>
            </div>
          )}
        </div>

        {/* Tip at the bottom */}
        <div className="mt-6 text-center text-[#6b7280] text-sm">
          <span className="opacity-0 animate-fadeIn" style={{ animationDelay: '1s' }}>
            💡 Tip: CodeDecipher works best with well-documented code
          </span>
        </div>
      </div>
    </div>
  );
};