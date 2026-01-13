import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { useFavorites } from '../contexts/FavoritesContext';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const Recipe = () => {
  const { recipeId } = useParams();
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  );
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  if (loading) return <Spinner message="Loading recipe details..." />;
  if (error) return <ErrorMessage message={error} />;

  const recipe = data?.meals?.[0];

  if (!recipe) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>Recipe not found</h2>
          <p>Sorry, we couldn't find the recipe you're looking for.</p>
        </div>
      </div>
    );
  }

  const getIngredients = () => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  const ingredients = getIngredients();
  const isRecipeFavorite = isFavorite(recipe.idMeal);

  const handleFavoriteToggle = () => {
    if (isRecipeFavorite) {
      removeFromFavorites(recipe.idMeal);
    } else {
      addToFavorites(recipe.idMeal);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '40px', alignItems: 'start' }}>
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal}
          style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '15px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}
        />
        <div style={{ padding: '20px 0' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '20px', lineHeight: '1.2' }}>{recipe.strMeal}</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
            {recipe.strCategory && (
              <span style={{ fontSize: '1.1rem', color: '#007bff', fontWeight: '500' }}>Category: {recipe.strCategory}</span>
            )}
            {recipe.strArea && (
              <span style={{ fontSize: '1.1rem', color: '#007bff', fontWeight: '500' }}>Cuisine: {recipe.strArea}</span>
            )}
          </div>
          <button 
            onClick={handleFavoriteToggle}
            className={`btn ${isRecipeFavorite ? 'btn-danger' : 'btn-primary'}`}
            style={{ marginRight: '15px', marginBottom: '15px' }}
          >
            {isRecipeFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
          {recipe.strYoutube && (
            <a 
              href={recipe.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ marginBottom: '15px' }}
            >
              Watch Video
            </a>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '20px', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
            Ingredients
          </h2>
          <ul style={{ listStyle: 'none', padding: '0' }}>
            {ingredients.map((item, index) => (
              <li key={index} style={{ display: 'flex', padding: '12px 0', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', color: '#007bff', minWidth: '100px', marginRight: '15px' }}>{item.measure}</span>
                <span style={{ color: '#333', flex: '1' }}>{item.ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 style={{ fontSize: '1.8rem', color: '#333', marginBottom: '20px', borderBottom: '2px solid #007bff', paddingBottom: '10px' }}>
            Instructions
          </h2>
          <div style={{ lineHeight: '1.8' }}>
            {recipe.strInstructions.split('\n').map((paragraph, index) => (
              paragraph.trim() && (
                <p key={index} style={{ marginBottom: '20px', color: '#444', fontSize: '1.05rem' }}>
                  {paragraph.trim()}
                </p>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipe;
