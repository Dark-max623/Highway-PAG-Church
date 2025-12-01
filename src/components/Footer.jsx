import { Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiFacebook, FiInstagram, FiYoutube } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Church Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <span className="text-navy-dark font-bold text-lg">HPC</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">Highway PAG Church</h2>
                <p className="text-sm text-gold-light">A Place of Hope & Worship</p>
              </div>
            </div>
            <p className="text-gray-300">
              Empowering believers and transforming lives through the power of Jesus Christ.
            </p>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gold">Service Times</h3>
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span>Sunday Service:</span>
                <span className="text-gold">9:00 AM - 12:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Midweek Fellowship:</span>
                <span className="text-gold">Wednesday, 6:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Youth Service:</span>
                <span className="text-gold">Friday, 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/sermons" className="text-gray-300 hover:text-gold transition-colors">Sermons</Link></li>
              <li><Link to="/events" className="text-gray-300 hover:text-gold transition-colors">Events</Link></li>
              <li><Link to="/ministries" className="text-gray-300 hover:text-gold transition-colors">Ministries</Link></li>
              <li><Link to="/giving" className="text-gray-300 hover:text-gold transition-colors">Online Giving</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <FiMapPin className="text-gold" />
                <span className="text-gray-300">123 Faith Avenue, Nairobi, Kenya</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="text-gold" />
                <span className="text-gray-300">+254 712 345 678</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="text-gold" />
                <span className="text-gray-300">info@highwaypagchurch.org</span>
              </li>
            </ul>
            
            {/* Social Media */}
            <div className="mt-6 flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold hover:bg-gold hover:text-navy-dark transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold hover:bg-gold hover:text-navy-dark transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold hover:bg-gold hover:text-navy-dark transition-colors">
                <FiYoutube size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-bold mb-2 text-gold">Stay Updated</h3>
            <p className="text-gray-300 mb-4">Subscribe to our newsletter for weekly updates</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-2 rounded-lg text-navy-dark"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; {currentYear} Highway PAG Church. All rights reserved.</p>
          <p className="mt-2 text-sm">"For I know the plans I have for you," declares the LORD - Jeremiah 29:11</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;