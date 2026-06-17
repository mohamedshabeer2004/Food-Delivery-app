
import { ArrowRight, Star } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero section">
      <div className="container hero-container grid grid-cols-2 items-center gap-6">
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            Premium Quality Food
          </div>
          <h1 className="hero-title">
            The Fastest Delivery in <span className="text-highlight">Your City</span>
          </h1>
          <p className="hero-description">
            Experience the finest culinary delights delivered straight to your door. We partner with the top-rated restaurants to bring you an unforgettable dining experience at home.
          </p>
          <div className="hero-actions flex gap-4">
            <button 
              className="btn btn-primary flex items-center gap-2"
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Order Now <ArrowRight size={20} />
            </button>

          </div>
          
          <div className="hero-social-proof flex items-center gap-4">
            <div className="avatars flex">
              <div className="avatar"></div>
              <div className="avatar"></div>
              <div className="avatar"></div>
            </div>
            <div className="rating">
              <div className="stars flex gap-2">
                <Star size={16} fill="#F2994A" color="#F2994A" />
                <Star size={16} fill="#F2994A" color="#F2994A" />
                <Star size={16} fill="#F2994A" color="#F2994A" />
                <Star size={16} fill="#F2994A" color="#F2994A" />
                <Star size={16} fill="#F2994A" color="#F2994A" />
              </div>
              <p><strong>4.9/5</strong> from 2000+ reviews</p>
            </div>
          </div>
        </div>
        
        <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image-circle"></div>
          <img src="/hero-food.png" alt="Delicious premium food bowl" className="hero-image" />
          
          {/* Floating Card */}
          <div className="floating-card flex items-center gap-4">
            <div className="floating-icon">🛵</div>
            <div>
              <p className="floating-title">Fast Delivery</p>
              <p className="floating-subtitle">Under 30 mins</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
