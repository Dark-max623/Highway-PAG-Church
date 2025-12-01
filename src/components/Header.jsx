import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMinistriesOpen, setIsMinistriesOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Sermons', path: '/sermons' },
    { name: 'Events', path: '/events' },
    { name: 'Giving', path: '/giving' },
    { name: 'Contact', path: '/contact' },
  ];

  const ministryLinks = [
    { name: 'Men\'s Ministry', path: '/ministries#mens' },
    { name: 'Women\'s Ministry', path: '/ministries#womens' },
    { name: 'Youth Ministry', path: '/ministries#youth' },
    { name: 'Children\'s Ministry', path: '/ministries#children' },
    { name: 'Worship Team', path: '/ministries#worship' },
    { name: 'Outreach Team', path: '/ministries#outreach' },
    { name: 'Intercessory', path: '/ministries#intercessory' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
              <span className="text-navy-dark font-bold text-lg">HPC</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-navy-dark">Highway PAG Church</h1>
              <p className="text-sm text-gray-600">A Place of Hope & Worship</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-gold border-b-2 border-gold'
                    : 'text-navy-dark hover:text-gold'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Ministries Dropdown */}
            <div className="relative group">
              <button className="flex items-center font-medium text-navy-dark hover:text-gold transition-colors">
                Ministries
                <FiChevronDown className="ml-1" />
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-lg mt-2 p-4 min-w-[200px]">
                {ministryLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="block py-2 px-4 text-navy-dark hover:bg-gold-light hover:text-navy-dark rounded transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/giving"
              className="btn-primary"
            >
              Give Online
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-navy-dark"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-medium py-2 ${
                    location.pathname === link.path
                      ? 'text-gold'
                      : 'text-navy-dark'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Ministries Mobile Dropdown */}
              <div className="space-y-2">
                <button
                  className="flex items-center justify-between w-full font-medium text-navy-dark"
                  onClick={() => setIsMinistriesOpen(!isMinistriesOpen)}
                >
                  Ministries
                  <FiChevronDown className={`transform transition-transform ${isMinistriesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMinistriesOpen && (
                  <div className="pl-4 space-y-2">
                    {ministryLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        className="block py-2 text-gray-700 hover:text-gold"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/giving"
                className="btn-primary text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Give Online
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;