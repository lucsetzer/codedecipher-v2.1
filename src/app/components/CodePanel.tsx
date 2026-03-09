export const CodePanel = () => {
  const code = `function calculateTotal(price, quantity, taxRate, discount) {
  if (price < 0 || quantity < 0) {
    throw new Error('Price and quantity must be non-negative');
  }
  
  const subtotal = price * quantity;
  const discountedPrice = subtotal * (1 - discount);
  const total = discountedPrice * (1 + taxRate);
  
  return Math.round(total * 100) / 100;
}`;

  const lines = code.split('\n');

  const highlightLine = (line: string) => {
    // Simple syntax highlighting
    const keywords = ['function', 'const', 'if', 'throw', 'new', 'return'];
    let highlighted = line;

    // Highlight keywords
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
      highlighted = highlighted.replace(regex, '<span style="color: #c792ea;">$1</span>');
    });

    // Highlight strings
    highlighted = highlighted.replace(/'([^']*)'/g, '<span style="color: #c3e88d;">\'$1\'</span>');
    
    // Highlight numbers
    highlighted = highlighted.replace(/\b(\d+)\b/g, '<span style="color: #f78c6c;">$1</span>');
    
    // Highlight comments
    highlighted = highlighted.replace(/(\/\/.*$)/g, '<span style="color: #546e7a;">$1</span>');

    return <span dangerouslySetInnerHTML={{ __html: highlighted }} />;
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-0 mb-4">
          <h2 className="text-[#0cc0df] font-semibold text-sm md:text-base">src/utils/calculateTotal.js</h2>
          <div className="flex gap-2">
            <button 
              className="flex-1 md:flex-none px-4 py-2.5 md:px-3 md:py-1 bg-white/5 hover:bg-white/10 rounded text-sm text-[#e0e0e0] transition-colors"
              style={{ minHeight: '44px' }}
            >
              📋 Grab Code
            </button>
            <button 
              className="flex-1 md:flex-none px-4 py-2.5 md:px-3 md:py-1 bg-[#0cc0df] hover:bg-[#0bb0c9] text-[#1a2b3c] rounded text-sm font-medium transition-colors"
              style={{ minHeight: '44px' }}
            >
              ✨ Decode This
            </button>
          </div>
        </div>
        <div className="bg-[#0f1a27] rounded-lg overflow-hidden border border-white/10">
          <pre className="p-4 text-xs md:text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            <code>
              {lines.map((line, index) => (
                <div key={index} className="flex">
                  <span className="text-[#6b7280] select-none mr-4 md:mr-6 text-right" style={{ minWidth: '2rem' }}>
                    {index + 1}
                  </span>
                  <span>{highlightLine(line)}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};