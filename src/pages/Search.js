import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query');
  const [searchUrl, setSearchUrl] = useState('');

  useEffect(() => {
    if (query) {
      setSearchUrl(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
    }
  }, [query]);

  const { data, loading, error } = useFetch(searchUrl);

  if (!query) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>No search query provided</h2>
          <p>Please enter a search term to find recipes.</p>
        </div>
      </div>
    );
  }

  if (loading) return <Spinner message={`Searching for "${query}"...`} />;
  if (error) return <ErrorMessage message={error} />;

  const recipes = data?.meals || [];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '40px', padding: '20px 0' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#333', marginBottom: '10px' }}>Search Results</h1>
        <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: '1.6' }}>
          {recipes.length > 0 
            ? `Found ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''} for "${query}"`
            : `No recipes found for "${query}"`
          }
        </p>
      </div>
      
      {recipes.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '25px', 
          paddingBottom: '40px' 
        }}>
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} showCategory={true} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No recipes found</h2>
          <p>Try searching with different keywords or browse our categories.</p>
          <a href="/" className="btn btn-primary">Browse Categories</a>
        </div>
      )}
    </div>
  );
};

export default Search;
