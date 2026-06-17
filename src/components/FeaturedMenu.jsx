import { useState, useEffect } from 'react';
import { Star, Plus, Minus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './FeaturedMenu.css';
import { recipesData } from '../data/recipes';
import { useCategory } from '../context/CategoryContext';

const FeaturedMenu = () => {
  const { selectedCategoryId } = useCategory();
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    if (selectedCategoryId) {
      const items = recipesData[selectedCategoryId] || [];
      setMenuItems(items);
    } else {
      const allItems = Object.values(recipesData).flat();
      const shuffled = allItems.sort(() => Math.random() - 0.5);
      setMenuItems(shuffled.slice(0, 12));
    }
  }, [selectedCategoryId]);


  // component body already defined above
  const [favorites, setFavorites] = useState({});
  const { cartItems, addToCart, updateQuantity } = useCart();

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    // Optional: add a tiny toast instead of an intrusive alert if possible, or just alert
    // alert(`Added ${item.name} to your cart!`); 
  };

  return (
    <section id="menu" className="section">
      <div className="container">
        <h2 className="section-title">Featured Menu</h2>

        <div className="menu-grid grid grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-image-container">
                {item.tag && <span className="menu-tag">{item.tag}</span>}
                <button
                  className="favorite-btn"
                  aria-label="Favorite"
                  onClick={() => toggleFavorite(item.id)}
                >
                  <Heart size={20} fill={favorites[item.id] ? "#ef4444" : "none"} color={favorites[item.id] ? "#ef4444" : "currentColor"} />
                </button>
                <img src={item.image} alt={item.name} className="menu-image" loading="lazy" />
              </div>

              <div className="menu-content">
                <div className="menu-rating flex items-center gap-1 mb-2">
                  <Star size={16} fill="#F2994A" color="#F2994A" />
                  <span>{item.rating}</span>
                </div>

                <h3 className="menu-name">{item.name}</h3>
                <p className="menu-restaurant">{item.restaurant}</p>

                <div className="menu-footer flex justify-between items-center mt-4">
                  <span className="menu-price">₹{item.price.toFixed(2)}</span>
                  {(() => {
                    const cartItem = cartItems.find(cartItem => cartItem.id === item.id);
                    if (cartItem && cartItem.quantity > 0) {
                      return (
                        <div className="flex items-center gap-2" style={{ background: 'var(--color-background)', borderRadius: 'var(--radius-full)', padding: '0.25rem' }}>
                          <button onClick={() => updateQuantity(item.id, -1)} className="flex items-center justify-center" style={{ width: '32px', height: '32px', border: '1px solid var(--color-border)', background: 'white', borderRadius: '50%', cursor: 'pointer', transition: 'var(--transition-normal)' }}>
                            <Minus size={16} />
                          </button>
                          <span style={{ fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{cartItem.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="flex items-center justify-center" style={{ width: '32px', height: '32px', border: 'none', background: 'var(--color-primary)', color: 'white', borderRadius: '50%', cursor: 'pointer', transition: 'var(--transition-normal)' }}>
                            <Plus size={16} />
                          </button>
                        </div>
                      );
                    }
                    return (
                      <button className="add-btn" aria-label="Add to cart" onClick={() => handleAddToCart(item)}>
                        <Plus size={20} />
                      </button>
                    );
                  })()}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button className="btn btn-secondary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to Top</button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
