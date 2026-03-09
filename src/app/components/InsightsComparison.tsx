import { AlertCircle, CheckCircle, TrendingUp, AlertTriangle, Clock, Zap } from 'lucide-react';

export const InsightsComparison = () => {
  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6">
        <h2 className="text-[#0cc0df] font-semibold mb-2">Adaptive Intelligence</h2>
        <p className="text-[#6b7280] text-sm mb-6">Same code, three perspectives</p>

        {/* Three Panels Side by Side */}
        <div className="grid grid-cols-3 gap-4">
          {/* NOVICE PANEL */}
          <div className="bg-white/5 rounded-lg border border-white/10 p-4">
            <div className="mb-4">
              <div className="inline-block px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full mb-3">
                <span className="text-green-400 text-xs font-semibold">NOVICE</span>
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">What this function does</h3>
            </div>

            <div className="space-y-3">
              <p className="text-[#e0e0e0] text-xs leading-relaxed">
                This function adds up prices and tax. It's like a shopping cart calculator!
              </p>

              <div className="space-y-2">
                <h4 className="text-[#0cc0df] text-xs font-medium flex items-center gap-1">
                  <CheckCircle size={14} />
                  How it works:
                </h4>
                <ul className="space-y-1 text-[#e0e0e0] text-xs ml-5">
                  <li className="list-disc">Takes a list of item prices</li>
                  <li className="list-disc">Adds them all together</li>
                  <li className="list-disc">Calculates tax on the total</li>
                  <li className="list-disc">Returns final amount to pay</li>
                </ul>
              </div>

              <div className="bg-orange-500/10 border border-orange-500/20 rounded p-3">
                <h4 className="text-orange-400 text-xs font-medium flex items-center gap-1 mb-1">
                  <AlertCircle size={12} />
                  Common mistake
                </h4>
                <p className="text-[#e0e0e0] text-xs">
                  Make sure prices is always an array, or you'll get errors!
                </p>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded p-3">
                <h4 className="text-blue-400 text-xs font-medium mb-1">Example usage</h4>
                <code className="text-[#0cc0df] text-xs font-mono block">
                  calculateTotal([10, 20, 5])
                  <br />
                  <span className="text-[#6b7280]">// Returns: 37.10</span>
                </code>
              </div>
            </div>
          </div>

          {/* PROFESSIONAL PANEL */}
          <div className="bg-white/5 rounded-lg border border-white/10 p-4">
            <div className="mb-4">
              <div className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full mb-3">
                <span className="text-blue-400 text-xs font-semibold">PROFESSIONAL</span>
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">Code Analysis</h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[#e0e0e0] text-xs">Complexity</span>
                <span className="text-[#0cc0df] text-xs font-mono">O(n) reducer</span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#6b7280]">Complexity Score</span>
                  <span className="text-white font-semibold">4/10</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0cc0df] w-[40%]"></div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-[#0cc0df] text-xs font-medium">Dependencies</h4>
                <ul className="space-y-1 text-[#e0e0e0] text-xs">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Tax API integration</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
                    <span>Array.reduce pattern</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-[#0cc0df] text-xs font-medium">Edge cases</h4>
                <ul className="space-y-1 text-[#e0e0e0] text-xs">
                  <li className="flex items-start gap-1.5">
                    <AlertCircle size={12} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>Empty array handling</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <AlertCircle size={12} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                    <span>Floating point precision</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/20 rounded p-3">
                <h4 className="text-purple-400 text-xs font-medium flex items-center gap-1 mb-1">
                  <Zap size={12} />
                  Performance
                </h4>
                <p className="text-[#e0e0e0] text-xs">
                  Consider memoization for repeated calculations with same inputs
                </p>
              </div>
            </div>
          </div>

          {/* ARCHITECT PANEL */}
          <div className="bg-white/5 rounded-lg border border-white/10 p-4">
            <div className="mb-4">
              <div className="inline-block px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full mb-3">
                <span className="text-purple-400 text-xs font-semibold">ARCHITECT</span>
              </div>
              <h3 className="text-white font-semibold text-sm mb-2">System Design View</h3>
            </div>

            <div className="space-y-3">
              <p className="text-[#e0e0e0] text-xs leading-relaxed">
                Core domain logic in <span className="text-[#0cc0df] font-mono">OrderProcessing</span> bounded context
              </p>

              <div className="space-y-2">
                <h4 className="text-[#0cc0df] text-xs font-medium flex items-center gap-1">
                  <TrendingUp size={12} />
                  Integration points
                </h4>
                <ul className="space-y-1 text-[#e0e0e0] text-xs ml-5">
                  <li className="list-disc">Tax service (external)</li>
                  <li className="list-disc">Pricing engine</li>
                  <li className="list-disc">Order aggregate root</li>
                </ul>
              </div>

              <div className="bg-red-500/10 border border-red-500/20 rounded p-3">
                <h4 className="text-red-400 text-xs font-medium flex items-center gap-1 mb-1">
                  <AlertTriangle size={12} />
                  Risk assessment
                </h4>
                <p className="text-[#e0e0e0] text-xs">
                  Single point of failure if tax API is down. No circuit breaker.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-[#0cc0df] text-xs font-medium">Technical debt</h4>
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded px-2 py-1">
                  <p className="text-yellow-400 text-xs">Missing audit trail for tax calculations</p>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/20 rounded p-3">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-green-400 text-xs font-medium">Refactor recommendation</h4>
                  <span className="text-[#6b7280] text-xs flex items-center gap-1">
                    <Clock size={10} />
                    2d
                  </span>
                </div>
                <p className="text-[#e0e0e0] text-xs">
                  Extract to TaxCalculationService with retry logic and event sourcing
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};