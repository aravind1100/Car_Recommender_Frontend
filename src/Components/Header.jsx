const Header = () => {
  return (
    <header className="w-full py-5 px-4 md:px-8 border-b border-white/5 bg-transparent backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1-1v10M21 16V10a2 2 0 00-2-2h-5m0 8h5" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
            Car <span className="text-cyan-400">Recommender</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium">Find your perfect match in seconds</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 bg-cyan-500/5 text-cyan-300 px-3 py-1.5 rounded-full border border-cyan-500/15">
        <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
        <span className="text-xs font-semibold">Active Search Engine</span>
      </div>
    </header>
  );
};

export default Header;
