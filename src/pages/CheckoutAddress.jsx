import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CheckoutAddress = () => {
  const navigate = useNavigate();
  const { updateCheckoutData, checkoutData } = useCart();
  const [formData, setFormData] = useState(checkoutData.address || {
    fullName: '',
    address: '',
    city: '',
    zip: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCheckoutData('address', formData);
    navigate('/checkout/payment');
  };

  return (
    <div className="section container" style={{ minHeight: '60vh', paddingTop: '8rem', maxWidth: '600px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '0.875rem' }}>
        <span style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>1. Delivery</span>
        <span style={{ color: 'var(--color-text-light)' }}>2. Payment</span>
        <span style={{ color: 'var(--color-text-light)' }}>3. Confirmation</span>
      </div>

      <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Delivery Details</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input required type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} style={inputStyle} />
            <input required type="text" name="address" placeholder="Street Address" value={formData.address} onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input required type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} />
              <input required type="text" name="zip" placeholder="ZIP Code" value={formData.zip} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} />
            </div>
            <input required type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} style={inputStyle} />
            
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
              Continue to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '1rem',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--color-border)',
  fontSize: '1rem',
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'border-color 0.3s ease'
};

export default CheckoutAddress;
