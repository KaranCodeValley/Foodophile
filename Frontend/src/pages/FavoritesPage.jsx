import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';

const FavoritesPage = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const apiKey = '0b3ce19451954b7589e63046d6677cff';
  
  // 43af9c5cd63c4af2ac982289f0e45cf5

  useEffect(() => {
    const fetchFavoriteRecipes = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const savedFavorites = localStorage.getItem('favorites');
        if (!savedFavorites) {
          setFavoriteRecipes([]);
          setIsLoading(false);
          return;
        }

        const favoriteIds = JSON.parse(savedFavorites);
        const recipes = [];

        for (const id of favoriteIds) {
          const res = await fetch(
            `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}`
          );
          
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          
          const data = await res.json();
          recipes.push(data);
        }

        setFavoriteRecipes(recipes);
      } catch (err) {
        console.error("Error fetching favorite recipes:", err);
        setError(err.message);
      }
      setIsLoading(false);
    };

    fetchFavoriteRecipes();
  }, []);

  const removeFavorite = (recipeId) => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites);
      const newFavorites = favorites.filter(id => id !== recipeId);
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      setFavoriteRecipes(prev => prev.filter(recipe => recipe.id !== recipeId));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <Navbar />
      <div className="pt-20 p-6">
        <h1 className="text-3xl font-bold mb-6">Favorite Recipes</h1>
        
        {error ? (
          <div className="text-red-500 p-4 bg-red-100 rounded">
            Error: {error}
          </div>
        ) : isLoading ? (
          <p>Loading favorite recipes...</p>
        ) : favoriteRecipes.length === 0 ? (
          <div className="text-center py-10">
            <FaHeart className="text-red-500 text-5xl mx-auto mb-4" />
            <p className="text-xl">No favorite recipes yet</p>
            <Link to="/recipes" className="text-blue-400 hover:text-blue-300 mt-4 inline-block">
              Browse recipes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteRecipes.map(recipe => (
              <div
                key={recipe.id}
                className="bg-zinc-800 p-4 rounded-lg hover:bg-zinc-700 transition relative"
              >
                <button
                  onClick={() => removeFavorite(recipe.id)}
                  className="absolute top-2 right-2 z-10 p-2 bg-zinc-900/50 rounded-full hover:bg-zinc-900/70 transition"
                >
                  <FaHeart className="text-red-500 text-xl" />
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
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage; 