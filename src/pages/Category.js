import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const Category = () => {
  const { categoryName } = useParams();
  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );

  if (loading) return <Spinner message={`Loading ${categoryName} recipes...`} />;
  if (error) return <ErrorMessage message={error} />;

  const recipes = data?.meals || [];

  if (recipes.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>No recipes found</h2>
          <p>Sorry, we couldn't find any recipes in the {categoryName} category.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '40px', padding: '20px 0' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#333', marginBottom: '10px' }}>{categoryName} Recipes</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: '1.6' }}>
          Discover {recipes.length} delicious {categoryName.toLowerCase()} recipes
        </p>
      </div>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '25px', 
        paddingBottom: '40px' 
      }}>
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Category;
