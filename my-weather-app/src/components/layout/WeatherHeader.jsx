import React, { useState, useEffect } from 'react';

const WeatherHeader = ({ onSearch, currentWeather, loading, searchCities }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setSearchQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (city) => {
    const cityName = typeof city === 'object' ? city.name : city;
    setSearchQuery(cityName);
    onSearch(cityName);
    setShowSuggestions(false);
  };

  useEffect(() => {
    const getSuggestions = async () => {
      if (searchQuery.trim().length > 1) {
        const results = await searchCities(searchQuery);
        setSuggestions(results);
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    };

    const timeoutId = setTimeout(getSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, searchCities]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="w-full">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-3xl text-primary">cloud</span>
          <p className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Weatherly
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Search Form - Hidden on mobile, visible on medium screens and up */}
          <div className="hidden md:flex items-center gap-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-1 shadow-subtle dark:shadow-dark-subtle transition-all duration-300 hover:shadow-lg hover:bg-white dark:hover:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50 hover:border-primary/30">
            <div className="relative w-72">
              <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 transition-colors duration-300 group-hover:text-primary">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a city..."
                className="form-input w-full rounded-full border-none bg-transparent py-2 pl-10 pr-4 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-primary to-blue-600 text-white transition-all duration-300 hover:from-primary-dark hover:to-blue-700 hover:scale-110 hover:shadow-lg"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          {/* Mobile Search Form - Visible only on mobile */}
          <div className="md:hidden flex-1 min-w-[200px] relative">
            <form onSubmit={handleSubmit}>
              <label className="flex flex-col h-12 w-full">
                <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-lg dark:shadow-dark-subtle transition-all duration-300 hover:shadow-xl hover:bg-white/90 dark:hover:bg-gray-800/90 backdrop-blur-sm border border-transparent hover:border-primary/20">
                  <div className="text-gray-500 dark:text-gray-400 flex bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm items-center justify-center pl-3 rounded-l-xl border-r-0 transition-colors duration-300 group-hover:text-primary">
                    <span className="material-symbols-outlined">search</span>
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search city..."
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-none text-gray-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm focus:border-none h-full placeholder:text-gray-500 dark:placeholder:text-gray-400 px-3 text-sm font-normal transition-colors duration-300"
                    disabled={loading}
                  />
                  <div className="flex items-center justify-center rounded-r-xl border-l-0 border-none bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm pr-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex min-w-[60px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-3 bg-gradient-to-r from-primary to-blue-600 text-white text-sm font-bold tracking-wide hover:from-primary-dark hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-md"
                    >
                      <span className="truncate">Go</span>
                    </button>
                  </div>
                </div>
              </label>
            </form>

            {/* Search Suggestions for Mobile */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg mt-1 z-10 max-h-60 overflow-y-auto backdrop-blur-sm">
                {suggestions.map((city, index) => (
                  <button
                    key={index}
                    className="w-full px-4 py-3 text-left hover:bg-primary/10 dark:hover:bg-primary/20 text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors duration-200"
                    onClick={() => handleSuggestionClick(city)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                      <span className="font-medium">
                        {typeof city === 'object' ? city.name : city}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button 
            className="relative inline-flex h-8 w-14 cursor-pointer items-center rounded-full bg-gray-200 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:bg-gray-700 hover:shadow-md"
            onClick={toggleDarkMode}
          >
            <span className="sr-only">Toggle dark mode</span>
            <span className={`absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-yellow-500 shadow-lg transition-all duration-300 ease-in-out ${isDarkMode ? 'translate-x-6 dark:bg-gray-800 dark:text-indigo-400' : ''}`}>
              <span className={isDarkMode ? 'hidden' : 'block'}>
                <span className="material-symbols-outlined text-base">light_mode</span>
              </span>
              <span className={isDarkMode ? 'block' : 'hidden'}>
                <span className="material-symbols-outlined text-base">dark_mode</span>
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Search Suggestions for Desktop */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-72 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-10 max-h-60 overflow-y-auto hidden md:block backdrop-blur-sm">
          {suggestions.map((city, index) => (
            <button
              key={index}
              className="w-full px-4 py-3 text-left hover:bg-primary/10 dark:hover:bg-primary/20 text-gray-800 dark:text-white border-b border-gray-100 dark:border-gray-700 last:border-b-0 transition-colors duration-200"
              onClick={() => handleSuggestionClick(city)}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                <span className="font-medium">
                  {typeof city === 'object' ? city.name : city}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default WeatherHeader;