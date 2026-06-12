const SkeletonLoader = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="glass-panel rounded-2xl p-5 border border-slate-800 animate-pulse space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <div className="h-5 w-32 bg-slate-800 rounded-lg"></div>
              <div className="h-4 w-24 bg-slate-800 rounded-lg"></div>
            </div>
            <div className="h-8 w-16 bg-slate-800 rounded-lg"></div>
          </div>
          <div className="h-10 w-full bg-slate-800 rounded-lg"></div>
          <div className="grid grid-cols-3 gap-3">
            <div className="h-12 bg-slate-800/60 rounded-lg"></div>
            <div className="h-12 bg-slate-800/60 rounded-lg"></div>
            <div className="h-12 bg-slate-800/60 rounded-lg"></div>
          </div>
          <div className="h-16 w-full bg-slate-800/60 rounded-lg"></div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
