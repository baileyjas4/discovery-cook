import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <div className="card">
      <Link to={`/category/${category.strCategory}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={category.strCategoryThumb} 
          alt={category.strCategory}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
        <div style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>
            {category.strCategory}
          </h3>
          <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.4' }}>
            {category.strCategoryDescription}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default CategoryCard;
