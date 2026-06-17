import React from 'react';
import './Categories.css';

const CategoryCard = React.memo(({ category, isActive, onClick }) => (
  <div
    key={category.id}
    className={`category-card ${isActive ? 'active' : ''}`}
    onClick={onClick}
  >
    <div className="category-icon-wrapper">
      <span className="category-emoji">{category.image}</span>
    </div>
    <h3 className="category-name">{category.name}</h3>
  </div>
));

export default CategoryCard;
