import { Suspense } from 'react';
import { CategoryProvider } from './context/CategoryContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Seo from './components/Seo';
import Footer from './components/Footer';

import Home from './pages/Home';
import CartPage from './pages/CartPage';
import CheckoutAddress from './pages/CheckoutAddress';
import CheckoutPayment from './pages/CheckoutPayment';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <HelmetProvider>
      <CartProvider>
        <CategoryProvider>
          <Router>
            <div className="app">
            <Seo />
            <Navbar />
            
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout/address" element={<CheckoutAddress />} />
                <Route path="/checkout/payment" element={<CheckoutPayment />} />
                <Route path="/checkout/confirm" element={<OrderConfirmation />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </main>
            
            <Suspense fallback={<div style={{ padding: '2rem', background: '#1F2937' }}></div>}>
              <Footer />
            </Suspense>
          </div>
          </Router>
        </CategoryProvider>
      </CartProvider>
    </HelmetProvider>
  );
}

export default App;
