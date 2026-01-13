import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe, showCategory = false }) => {
  const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="card">
      <Link to={`/recipe/${recipe.idMeal}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
        <div style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '10px', color: '#333', lineHeight: '1.3' }}>
            {recipe.strMeal}
          </h3>
          {showCategory && recipe.strCategory && (
            <p style={{ color: '#007bff', fontSize: '0.9rem', fontWeight: '500', marginBottom: '10px' }}>
              Category: {recipe.strCategory}
            </p>
          )}
          {recipe.strInstructions && (
            <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.4' }}>
              {truncateText(recipe.strInstructions)}
            </p>
          )}
        </div>
      </Link>
    </div>
  );
};

export default RecipeCard;
