import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-gray-300 pt-16 pb-8">
      <div className="px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">DreamHomes</h3>
            <p className="text-gray-400 mb-4">
              Your trusted partner in finding the perfect property across India.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">

              <li><Link to="/" onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })}className="text-gray-400 hover:text-white transition-colors">Home</Link></li>

                <li><Link to="/about" onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>

              <li><Link to="/properties" onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors">Properties</Link></li>

              

              <li><Link to="/projects" onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors">Projects</Link></li>
                
                <li><Link to="/agents" onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })} className="text-gray-400 hover:text-white transition-colors">Agents</Link></li>

              <li><Link to="/contact" onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })}className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Buy Property</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Rent Property</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Valuation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Legal Services</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📧 info@dreamhomes.com</li>
              <li>📞 +91 98765 43210</li>
              <li>🏢 Mumbai, India</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="text-center">
            <p className="text-gray-400">© 2026 DreamHomes. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;