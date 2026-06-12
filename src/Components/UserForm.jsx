import { useState } from 'react';
import axios from 'axios';
import Header from './Header.jsx';
import FilterForm from './FilterForm.jsx';
import CarCard from './CarCard.jsx';
import SkeletonLoader from './SkeletonLoader.jsx';
import { WelcomeState, EmptyState, ErrorState } from './StatusStates.jsx';


const UserForm = () => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    variant: '',
    price: 40,
    bodytype: '',
  });

  const [recommendedCars, setRecommendedCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handlePriceChange = (e) => {
    setFormData({
      ...formData,
      price: parseFloat(e.target.value),
    });
  };

  const handleClear = () => {
    setFormData({
      brand: '',
      model: '',
      variant: '',
      price: 40,
      bodytype: '',
    });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/cars/recommend`, formData);
      setRecommendedCars(response.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-mesh text-slate-100 flex flex-col antialiased">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Side: Filter Form */}
        <section className="w-full lg:w-96 lg:sticky lg:top-8 flex-shrink-0">
          <FilterForm
            formData={formData}
            handleChange={handleChange}
            handlePriceChange={handlePriceChange}
            handleClear={handleClear}
            handleSubmit={handleSubmit}
          />
        </section>

        {/* Right Side: Results Display */}
        <section className="flex-1 w-full min-h-[500px]">
          {loading && <SkeletonLoader />}

          {error && !loading && <ErrorState error={error} handleRetry={handleSubmit} />}

          {!hasSearched && !loading && <WelcomeState />}

          {hasSearched && !loading && !error && recommendedCars.length === 0 && (
            <EmptyState handleClear={handleClear} />
          )}

          {hasSearched && !loading && !error && recommendedCars.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-white">
                  Recommended Matches ({recommendedCars.length})
                </h3>
                <span className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-3 py-1.5 rounded-full font-semibold">
                  Sorted by Relevance
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendedCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default UserForm;