
import { MapPin, Phone, Mail, Globe, MessageCircle, Share2 } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="about" className="footer">
      <div className="container">
        <div className="footer-grid grid grid-cols-4 gap-6">
          <div className="footer-col">
            <a href="#" className="logo" style={{ color: 'white', display: 'block', marginBottom: '1.5rem' }}>
              Tole<span className="text-primary">N</span>Stone
            </a>
            <p className="footer-desc">
              Premium food delivery service, bringing you the finest culinary experiences straight to your door.
            </p>
            <div className="social-links flex gap-4 mt-6">
              <a href="#" aria-label="Website"><Globe size={20} /></a>
              <a href="#" aria-label="Chat"><MessageCircle size={20} /></a>
              <a href="#" aria-label="Share"><Share2 size={20} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Restaurants</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-heading">Support</h4>
            <ul className="footer-links">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Safety</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li className="flex gap-2">
                <MapPin size={20} className="text-primary" />
                <span>123 Premium Lane, Gourmet City, GC 12345</span>
              </li>
              <li className="flex gap-2">
                <Phone size={20} className="text-primary" />
                <span>+1-800-PREMIUM</span>
              </li>
              <li className="flex gap-2">
                <Mail size={20} className="text-primary" />
                <span>support@tolenstone.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom flex justify-between items-center">
          <p>&copy; {new Date().getFullYear()} ToleNStone. All rights reserved.</p>
          <div className="payment-methods flex gap-2">
            {/* Payment icons could go here */}
            <span>💳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
