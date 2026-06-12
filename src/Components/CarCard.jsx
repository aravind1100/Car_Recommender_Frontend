const CarCard = ({ car }) => {
  // Helper to render stars for safety rating
  const renderSafetyRating = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(
          <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      } else {
        stars.push(
          <svg key={i} className="w-4 h-4 text-slate-700 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      }
    }
    return stars;
  };

  return (
    <article className="glass-panel rounded-2xl overflow-hidden hover:scale-[1.01] hover:border-slate-700 transition duration-300 flex flex-col group">
      {/* Top Section */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start gap-4 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md">
                {car.brand}
              </span>
              <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md">
                {car.bodyType}
              </span>
            </div>
            <h4 className="text-lg font-extrabold text-white mt-2 group-hover:text-cyan-400 transition duration-200">
              {car.model}
            </h4>
            <p className="text-xs text-slate-400 font-medium mt-0.5">{car.variant}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-400 font-medium">Price</div>
            <div className="text-xl font-black text-cyan-400 mt-0.5">₹ {car.priceLakhs} L</div>
          </div>
        </div>

        {/* Specs badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs bg-slate-900 text-slate-300 px-2.5 py-1 rounded-md font-medium">
            Fuel: {car.fuelType}
          </span>
          <span className="text-xs bg-slate-900 text-slate-300 px-2.5 py-1 rounded-md font-medium">
            Gearbox: {car.transmission}
          </span>
          <span className="text-xs bg-slate-900 text-slate-300 px-2.5 py-1 rounded-md font-medium">
            Seats: {car.seatingCapacity}
          </span>
        </div>

        {/* Specs Details Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 mt-auto">
          <div className="bg-[#090f20]/60 p-2.5 rounded-xl border border-slate-800">
            <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Engine</span>
            <span className="text-xs font-semibold text-slate-200">{car.engine}</span>
          </div>
          <div className="bg-[#090f20]/60 p-2.5 rounded-xl border border-slate-800">
            <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Power</span>
            <span className="text-xs font-semibold text-slate-200">{car.power}</span>
          </div>
          <div className="bg-[#090f20]/60 p-2.5 rounded-xl border border-slate-800">
            <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Mileage</span>
            <span className="text-xs font-semibold text-emerald-400">{car.mileage}</span>
          </div>
          <div className="bg-[#090f20]/60 p-2.5 rounded-xl border border-slate-800">
            <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Airbags</span>
            <span className="text-xs font-semibold text-slate-200">{car.airbags} airbags</span>
          </div>
        </div>

        {/* Safety & Rating row */}
        <div className="flex justify-between items-center py-2.5 border-t border-slate-850 mt-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Safety:</span>
            <div className="flex gap-0.5">{renderSafetyRating(car.safetyRating)}</div>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xs font-extrabold text-amber-400">★ {car.userRating}</span>
            <span className="text-[10px] text-slate-500">/5</span>
          </div>
        </div>
      </div>

      {/* Bottom Review summary */}
      <div className="bg-slate-950/40 px-5 py-3 border-t border-slate-850 text-xs text-slate-400 italic">
        "{car.reviewSummary}"
      </div>
    </article>
  );
};

export default CarCard;
