const FilterForm = ({ formData, handleChange, handlePriceChange, handleClear, handleSubmit }) => {
  const brands = [
    'Maruti Suzuki', 'Hyundai', 'Tata', 'Toyota', 'Citroen', 
    'Renault', 'Kia', 'Honda', 'MG', 'Skoda', 'Volkswagen', 
    'Mahindra', 'BYD'
  ];

  const bodyTypes = ['Hatchback', 'SUV', 'Sedan', 'EV'];

  return (
    <div className="w-full glass-panel rounded-2xl p-6 shadow-xl">
      <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-cyan-400">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
        Filter Specifications
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Brand Filter */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Brand</label>
          <select 
            name="brand" 
            value={formData.brand} 
            onChange={handleChange}
            className="w-full bg-[#090f20] border border-slate-800 hover:border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition text-slate-100 cursor-pointer"
          >
            <option value="">Any Brand</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        {/* Body Type Filter */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Body Type</label>
          <select 
            name="bodytype" 
            value={formData.bodytype} 
            onChange={handleChange}
            className="w-full bg-[#090f20] border border-slate-800 hover:border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition text-slate-100 cursor-pointer"
          >
            <option value="">Any Body Type</option>
            {bodyTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Max Budget Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Max Budget</label>
            <span className="text-sm font-bold text-cyan-400">₹ {formData.price} Lakhs</span>
          </div>
          <input 
            type="range" 
            min="6.5" 
            max="40" 
            step="0.5"
            value={formData.price} 
            onChange={handlePriceChange}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500" 
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1">
            <span>₹ 6.5 Lakhs</span>
            <span>₹ 23 Lakhs</span>
            <span>₹ 40 Lakhs</span>
          </div>
        </div>

        {/* Model (Text) */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Model (Optional)</label>
          <input 
            type="text" 
            name="model" 
            value={formData.model} 
            onChange={handleChange}
            placeholder="e.g. Nexon, Creta"
            className="w-full bg-[#090f20] border border-slate-800 hover:border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition placeholder-slate-600 text-slate-100"
          />
        </div>

        {/* Variant (Text) */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Variant (Optional)</label>
          <input 
            type="text" 
            name="variant" 
            value={formData.variant} 
            onChange={handleChange}
            placeholder="e.g. Asta, Style"
            className="w-full bg-[#090f20] border border-slate-800 hover:border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition placeholder-slate-600 text-slate-100"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button 
            type="button"
            onClick={handleClear}
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold py-3 px-4 rounded-xl border border-slate-800 hover:border-slate-750 transition duration-200 text-sm cursor-pointer"
          >
            Reset
          </button>
          <button 
            type="submit"
            className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold py-3 px-4 rounded-xl shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/20 transition duration-200 text-sm cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default FilterForm;
