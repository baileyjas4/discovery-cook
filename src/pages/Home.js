import React from 'react';
import useFetch from '../hooks/useFetch';
import CategoryCard from '../components/CategoryCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const { data, loading, error } = useFetch('https://www.themealdb.com/api/json/v1/1/categories.php');

  if (loading) return <Spinner message="Loading categories..." />;
  if (error) return <ErrorMessage message={error} />;

  const categories = data?.categories || [];

  return (
    <div style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px', padding: '40px 0' }}>
          <h1 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '15px' }}>Discover Amazing Recipes</h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Browse through our collection of delicious recipes organized by category
          </p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '30px', 
          paddingBottom: '40px' 
        }}>
          {categories.map((category) => (
            <CategoryCard key={category.idCategory} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
