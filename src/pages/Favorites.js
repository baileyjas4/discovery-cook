import React, { useState, useEffect } from 'react';
import { useFavorites } from '../contexts/FavoritesContext';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const Favorites = () => {
  const { favorites } = useFavorites();
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFavoriteRecipes = async () => {
      if (favorites.length === 0) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        
        const recipePromises = favorites.map(async (recipeId) => {
          const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
          );
          if (!response.ok) {
            throw new Error(`Failed to fetch recipe ${recipeId}`);
          }
          const data = await response.json();
          return data.meals?.[0];
        });

        const recipes = await Promise.all(recipePromises);
        const validRecipes = recipes.filter(recipe => recipe !== null && recipe !== undefined);
        setFavoriteRecipes(validRecipes);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteRecipes();
  }, [favorites]);

  if (loading) return <Spinner message="Loading your favorite recipes..." />;
  if (error) return <ErrorMessage message={error} />;

  if (favorites.length === 0) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px', padding: '20px 0' }}>
          <h1 style={{ fontSize: '2.2rem', color: '#333', marginBottom: '10px' }}>Your Favorite Recipes</h1>
        </div>
        <div className="empty-state">
          <h2>No favorites yet!</h2>
          <p>Start exploring recipes and add them to your favorites to see them here.</p>
          <a href="/" className="btn btn-primary">Browse Recipes</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '40px', padding: '20px 0' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#333', marginBottom: '10px' }}>Your Favorite Recipes</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: '1.6' }}>
          You have {favoriteRecipes.length} favorite recipe{favoriteRecipes.length !== 1 ? 's' : ''}
        </p>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '25px', 
        paddingBottom: '40px' 
      }}>
        {favoriteRecipes.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} showCategory={true} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;
