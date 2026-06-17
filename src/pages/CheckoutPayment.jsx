import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CheckoutPayment = () => {
  const navigate = useNavigate();
  const { updateCheckoutData, checkoutData } = useCart();
  const [formData, setFormData] = useState(checkoutData.payment || {
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCheckoutData('payment', formData);
    navigate('/checkout/confirm');
  };

  return (
    <div className="section container" style={{ minHeight: '60vh', paddingTop: '8rem', maxWidth: '600px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '0.875rem' }}>
        <span style={{ color: 'var(--color-primary)' }}>✓ Delivery</span>
        <span style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>2. Payment</span>
        <span style={{ color: 'var(--color-text-light)' }}>3. Confirmation</span>
      </div>

      <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Payment Method</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input required type="text" name="cardName" placeholder="Name on Card" value={formData.cardName} onChange={handleChange} style={inputStyle} />
            <input required type="text" name="cardNumber" placeholder="Card Number (xxxx-xxxx-xxxx-xxxx)" value={formData.cardNumber} onChange={handleChange} style={inputStyle} />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input required type="text" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} />
              <input required type="text" name="cvv" placeholder="CVV" value={formData.cvv} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => navigate('/checkout/address')}>
                Back
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                Review Order
              </button>
            </div>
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

export default CheckoutPayment;
