import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;
    if (!name || !email || !password) {
      alert('Please fill all fields');
      return;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Simple localStorage based user store
    const existing = JSON.parse(localStorage.getItem('users') || '[]');
    // Check if email already exists
    if (existing.some((u) => u.email === email)) {
      alert('Email already registered');
      return;
    }
    const newUser = { name, email, password };
    localStorage.setItem('users', JSON.stringify([...existing, newUser]));
    alert('Account created successfully! Please log in.');
    navigate('/login');
  };

  return (
    <div className="section container" style={{ minHeight: '60vh', paddingTop: '8rem', maxWidth: '400px' }}>
      <div style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input name="name" type="text" placeholder="Full Name" required style={inputStyle} onChange={handleChange} />
            <input name="email" type="email" placeholder="Email Address" required style={inputStyle} onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" required style={inputStyle} onChange={handleChange} />
            <input name="confirmPassword" type="password" placeholder="Confirm Password" required style={inputStyle} onChange={handleChange} />
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
              Create Account
            </button>
            <button type="button" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%' }} onClick={() => navigate('/')}>Continue Purchase</button>
            <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-text-light)' }}>
              Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>Sign In</Link>
            </p>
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

export default Signup;
