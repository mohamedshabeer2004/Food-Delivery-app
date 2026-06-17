import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="section container" style={{ minHeight: '60vh', paddingTop: '8rem', maxWidth: '400px' }}>
      <div style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Sign In</h2>
        <form onSubmit={(e) => { e.preventDefault(); alert('Logged in successfully!'); }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input required type="email" placeholder="Email Address" style={inputStyle} />
            <input required type="password" placeholder="Password" style={inputStyle} />
            
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
              Sign In
            </button>
            <button type="button" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%' }} onClick={() => navigate('/')}>Continue Purchase</button>
            <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-text-light)' }}>
              Don't have an account? <Link to="/signup" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>Sign up</Link>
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

export default Login;
