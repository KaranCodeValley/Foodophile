import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const RecipePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // infinte scroll opart
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef();

  const apiKey = '0b3ce19451954b7589e63046d6677cff';

  useEffect(() => {
    const fetchRecipes = async () => {
      setIsLoading(true);
      setError(null);
      try {
        console.log('Fetching recipes...');
        const res = await fetch(
          `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&addRecipeInformation=true&number=12&offset=${(page - 1) * 12}`
        );
        
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        
        const data = await res.json();
        console.log('API Response:', data);
        
        if (!data.results || !Array.isArray(data.results)) {
          throw new Error('Invalid API response format');
        }
        //filter out duplicate
        const newRecipes = data.results.filter(
          r => !recipes.some(existing => existing.id === r.id)
        );
        const combinedRecipes = [...recipes, ...newRecipes];
        setRecipes(combinedRecipes);
        setFilteredRecipes(applyFilters(searchTerm, filters, combinedRecipes));
        setHasMore(data.results.length > 0);
      } catch (err) {
        console.error("Error fetching recipes:", err);
        setError(err.message);
      }
      setIsLoading(false);
    };

    fetchRecipes();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore && !isLoading) {
        setPage(prev => prev + 1);
      }
    });

    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    setFilteredRecipes(applyFilters(term, filters, recipes));
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    setFilteredRecipes(applyFilters(searchTerm, newFilters, recipes));
  };

  const applyFilters = (search, filters, allRecipes) => {
    return allRecipes.filter(recipe => {
      const matchesSearch = recipe.title.toLowerCase().includes(search);
      const matchesCuisine = filters.cuisine ? recipe.cuisines?.includes(filters.cuisine) : true;
      const matchesDiet = filters.diet ? recipe.diets?.includes(filters.diet.toLowerCase()) : true;
      const matchesMealType = filters.mealType ? recipe.dishTypes?.includes(filters.mealType.toLowerCase()) : true;
      const matchesTime = filters.maxTime ? recipe.readyInMinutes <= filters.maxTime : true;

      return matchesSearch && matchesCuisine && matchesDiet && matchesMealType && matchesTime;
    });
  };

  const toggleFavorite = (recipeId) => {
    setFavorites(prevFavorites => {
      const newFavorites = prevFavorites.includes(recipeId)
        ? prevFavorites.filter(id => id !== recipeId)
        : [...prevFavorites, recipeId];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <Navbar />
      
      {/* Mobile Filter Toggle Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-20 right-4 z-50 bg-zinc-800 p-2 rounded-lg shadow-lg"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
      </button>

      <div className="flex flex-col lg:flex-row pt-20">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-0 z-40 transform ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 transition-transform duration-300 ease-in-out lg:w-1/4 bg-zinc-800 p-6 overflow-y-auto`}
        >
          <div className="lg:hidden flex justify-end mb-4">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-white hover:text-gray-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <h2 className="text-xl font-bold mb-4">Search</h2>
          <input
            type="text"
            placeholder="Search for a recipe..."
            value={searchTerm}
            onChange={handleSearch}
            className="mb-6 p-2 border border-gray-700 bg-zinc-700 rounded w-full"
          />

          {/* Favorite Page Link */}
          <Link
            to="/favorites"
            className="flex items-center gap-2 mb-6 p-2 bg-zinc-700 rounded hover:bg-zinc-600 transition"
          >
            <FaHeart className="text-red-500" />
            <span>Favorite Recipes</span>
          </Link>

          {/* Filters */}
          <div className="mb-4">
            <label className="block mb-2">Cuisine</label>
            <select
              className="bg-zinc-700 text-white p-2 rounded w-full"
              onChange={(e) => handleFilterChange('cuisine', e.target.value)}
            >
              <option value="">All Cuisines</option>
              <option value="Italian">Italian</option>
              <option value="Indian">Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="Mexican">Mexican</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-2">Diet</label>
            <select
              className="bg-zinc-700 text-white p-2 rounded w-full"
              onChange={(e) => handleFilterChange('diet', e.target.value)}
            >
              <option value="">All Diets</option>
        
              <option value="vegan">Vegan</option>
              <option value="ketogenic">Ketogenic</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-2">Meal Type</label>
            <select
              className="bg-zinc-700 text-white p-2 rounded w-full"
              onChange={(e) => handleFilterChange('mealType', e.target.value)}
            >
              <option value="">All Meals</option>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="snack">Snack</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-2">Max Time (min)</label>
            <input
              type="number"
              placeholder="Max time"
              className="bg-zinc-700 text-white p-2 rounded w-full"
              onChange={(e) => handleFilterChange('maxTime', parseInt(e.target.value) || undefined)}
            />
          </div>
        </aside>

        {/* Recipe Grid */}
        <main className="w-full lg:w-3/4 p-4 lg:p-6">
          <h2 className="text-2xl font-bold mb-6">Recipes</h2>
          {error ? (
            <div className="text-red-500 p-4 bg-red-100 rounded">
              Error: {error}
            </div>
          ) : isLoading && recipes.length === 0 ? (
            <p>Loading recipes...</p>
          ) : filteredRecipes.length === 0 ? (
            <p>No recipes found matching your criteria.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
              {filteredRecipes.map((recipe, i) => (
                <div
                  key={recipe.id}
                  className="bg-zinc-800 p-4 rounded-lg hover:bg-zinc-700 transition relative"
                >
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleFavorite(recipe.id);
                    }}
                    className="absolute top-2 right-2 z-10 p-2 bg-zinc-900/50 rounded-full hover:bg-zinc-900/70 transition"
                  >
                    {favorites.includes(recipe.id) ? (
                      <FaHeart className="text-red-500 text-xl" />
                    ) : (
                      <FaRegHeart className="text-white text-xl" />
                    )}
                  </button>
                  <Link to={`/recipe/${recipe.id}`}>
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-lg font-bold line-clamp-2">{recipe.title}</h3>
                    <p className="text-sm">Time: {recipe.readyInMinutes} min</p>
                    <p className="text-sm">Servings: {recipe.servings}</p>
                  </Link>
                  {i === filteredRecipes.length - 1 && <div ref={observerRef} />}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default RecipePage;  