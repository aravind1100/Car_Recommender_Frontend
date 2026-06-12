export const WelcomeState = () => {
  return (
    <div className="w-full h-full min-h-[450px] glass-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-cyan-500/10 text-cyan-400 rounded-full border border-cyan-500/20 flex items-center justify-center mb-6 animate-pulse">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">Ready to Recommend</h3>
      <p className="text-slate-400 max-w-sm text-sm">
        Select your preferred brand, body type, and budget in the panel, then hit Search to discover your perfect car match.
      </p>
    </div>
  );
};

export const EmptyState = ({ handleClear }) => {
  return (
    <div className="w-full h-full min-h-[450px] glass-panel rounded-2xl p-8 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20 flex items-center justify-center mb-6">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">No Matching Cars</h3>
      <p className="text-slate-400 max-w-sm text-sm mb-4">
        We couldn't find any cars matching your precise filters. Try easing up on some constraints, like selecting "Any Brand" or increasing your budget limit.
      </p>
      <button 
        onClick={handleClear}
        className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 font-semibold px-5 py-2.5 rounded-xl text-xs transition duration-200 cursor-pointer"
      >
        Reset Filters
      </button>
    </div>
  );
};

export const ErrorState = ({ error, handleRetry }) => {
  return (
    <div className="w-full glass-panel rounded-2xl p-6 border border-red-500/20 bg-red-500/5 text-center flex flex-col items-center justify-center">
      <svg className="w-12 h-12 text-red-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <h4 className="text-lg font-bold text-red-200 mb-1">Failed to Connect</h4>
      <p className="text-sm text-red-455 max-w-md">{error}</p>
      <button 
        onClick={handleRetry}
        className="mt-4 bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/30 font-semibold px-4 py-2 rounded-xl text-xs transition duration-200 cursor-pointer"
      >
        Try Again
      </button>
    </div>
  );
};
