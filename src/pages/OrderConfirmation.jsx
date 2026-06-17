import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';

const InvalidOrderNotice = React.memo(() => (
  <div className="section container text-center section-container">
    <h2>Invalid Order</h2>
    <p className="mb-4">
      It looks like your cart is empty or you missed some steps. Press the button below and reload the page for a new order.
    </p>
    <Link to="/" className="btn btn-primary">Go Home</Link>
  </div>
));

const OrderConfirmation = () => {
  const { cartItems, checkoutData, totalPrice, clearCart } = useCart();

  // Clear cart on unmount
  useEffect(() => {
    return () => {
      clearCart();
    };
  }, [clearCart]);

  if (!checkoutData.address || cartItems.length === 0) {
    return <InvalidOrderNotice />;
  }

  return (
    <div className="section container max-w-lg section-container">
      <div className="flex justify-between mb-4 text-sm">
        <span className="text-primary">✓ Delivery</span>
        <span className="text-primary">✓ Payment</span>
        <span className="font-bold text-primary">3. Confirmation</span>
      </div>

      <div className="bg-white-card">
        <CheckCircle size={64} color="#F2994A" className="mx-auto mb-6" />
        <h2 className="mb-4">Order Confirmed!</h2>
        <p className="text-light mb-6">
          Thank you for your purchase, {checkoutData.address.fullName}. Your food is being prepared and will be delivered to:
        </p>
        <div className="bg-background p-4 rounded-md mb-4 text-left">
          <p><strong>Address:</strong> {checkoutData.address.address}, {checkoutData.address.city} {checkoutData.address.zip}</p>
          <p><strong>Total Paid:</strong> ₹{(totalPrice + 50).toFixed(2)}</p>
          <p><strong>Estimated Delivery:</strong> 30 - 45 Minutes</p>
        </div>
        <Link to="/" className="btn btn-primary w-full">Back to Home</Link>
      </div>
    </div>
  );
};

export default React.memo(OrderConfirmation);
