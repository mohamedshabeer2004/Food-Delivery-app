
import { useCart } from '../context/CartContext';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (cartItems.length === 0) {
    return (
      <div className="section container text-center" style={{ minHeight: '60vh', paddingTop: '8rem' }}>
        <h2>Your cart is empty</h2>
        <p className="mb-6 mt-4" style={{ color: 'var(--color-text-light)' }}>Add some delicious meals from our menu!</p>
        <Link to="/" className="btn btn-primary">Browse Menu</Link>
      </div>
    );
  }

  return (
    <div className="section container" style={{ minHeight: '60vh', paddingTop: '8rem' }}>
      <h2 className="section-title" style={{ margin: '0 0 3rem 0', left: 'auto', transform: 'none', textAlign: 'left' }}>Your Cart</h2>
      
      <div className="flex flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="cart-items">
          {cartItems.map(item => (
            <div key={item.id} className="flex items-center justify-between p-4 mb-4" style={{ background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem' }}>{item.name}</h3>
                  <p style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>₹{item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2" style={{ background: 'var(--color-background)', borderRadius: 'var(--radius-full)', padding: '0.25rem' }}>
                  <button onClick={() => updateQuantity(item.id, -1)} className="flex items-center justify-center" style={{ width: '30px', height: '30px', border: 'none', background: 'white', borderRadius: '50%', cursor: 'pointer' }}>
                    <Minus size={16} />
                  </button>
                  <span style={{ fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="flex items-center justify-center" style={{ width: '30px', height: '30px', border: 'none', background: 'white', borderRadius: '50%', cursor: 'pointer' }}>
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.5rem' }}>
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="cart-summary p-6" style={{ background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>Order Summary</h3>
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>Delivery Fee</span>
            <span>₹50.00</span>
          </div>
          <div className="flex justify-between mb-6" style={{ fontWeight: 'bold', fontSize: '1.25rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--color-primary)' }}>₹{(totalPrice + 50).toFixed(2)}</span>
          </div>
          
          <button 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            onClick={() => navigate('/checkout/address')}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
