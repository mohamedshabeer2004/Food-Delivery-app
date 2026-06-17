import React from 'react';
import './Categories.css';
import { useCategory } from '../context/CategoryContext';

const categoriesData = [
  { id: 1, name: 'Burger', image: '🍔', active: false },
  { id: 2, name: 'Pizza', image: '🍕', active: false },
  { id: 3, name: 'Sushi', image: '🍣', active: false },
  { id: 4, name: 'Healthy', image: '🥗', active: false },
  { id: 5, name: 'Desserts', image: '🍰', active: false },
  { id: 6, name: 'Drinks', image: '🥤', active: false },
];

const Categories = () => {
  const [activeId, setActiveId] = React.useState(null);
  const { selectedCategoryId, setSelectedCategoryId } = useCategory();
  // Ensure page scrolls to top when no category is selected (e.g., after reload)
  React.useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);


  return (
    <section id="categories" className="section bg-white">
      <div className="container">
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title" style={{ margin: 0, left: 'auto', transform: 'none' }}>
            What's on your mind?
          </h2>
        </div>

        <div className="categories-scroll flex gap-6">
          {categoriesData.map((category) => (
            <div
              key={category.id}
              className={`category-card ${activeId === category.id ? 'active' : ''}`}
              onClick={() => {
                if (activeId === category.id) {
                  setActiveId(null);
                  setSelectedCategoryId(null);
                } else {
                  setActiveId(category.id);
                  setSelectedCategoryId(category.id);
                  const menuEl = document.getElementById('menu');
                  if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <div className="category-icon-wrapper">
                <span className="category-emoji">{category.image}</span>
              </div>
              <h3 className="category-name">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
