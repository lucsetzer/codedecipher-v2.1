export const CodeSkeleton = () => {
  return (
    <div className="h-full overflow-y-auto animate-pulse">
      <div className="p-4 md:p-6">
        {/* Header skeleton */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-0 mb-4">
          <div className="h-5 w-48 bg-white/10 rounded"></div>
          <div className="flex gap-2">
            <div className="h-10 w-28 bg-white/10 rounded"></div>
            <div className="h-10 w-32 bg-white/10 rounded"></div>
          </div>
        </div>

        {/* Code block skeleton */}
        <div className="bg-[#0f1a27] rounded-lg overflow-hidden border border-white/10 p-4">
          <div className="space-y-3">
            {[...Array(12)].map((_, index) => (
              <div key={index} className="flex items-center gap-4">
                {/* Line number */}
                <div className="w-6 h-4 bg-white/5 rounded"></div>
                {/* Code line */}
                <div 
                  className="h-4 bg-white/10 rounded" 
                  style={{ 
                    width: `${Math.random() * 40 + 40}%`,
                    animationDelay: `${index * 0.1}s` 
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};