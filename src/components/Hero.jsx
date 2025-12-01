import { Link } from 'react-router-dom';
import { FiPlayCircle, FiCalendar, FiDollarSign } from 'react-icons/fi';

const Hero = () => {
  // Safe SVG pattern string
  const svgPattern = `url("data:image/svg+xml,%3Csvg width='52' height='26' viewBox='0 0 52 26'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <section className="relative bg-gradient-to-r from-navy-dark to-navy-light text-white">
      {/* Background Image/Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{ 
          backgroundImage: svgPattern,
          backgroundSize: '52px 26px'
        }}
      />
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight animate-slide-up">
            Welcome to Highway PAG Church
            <span className="block text-gold mt-2">A Place of Hope, Worship & Transformation</span>
          </h1>
          
          <p className="text-xl mb-8 text-gray-200 animate-slide-up" style={{ animationDelay: '200ms' }}>
            Empowering believers and transforming lives through the power of Jesus Christ.
          </p>
          
          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <Link to="/events" className="btn-primary inline-flex items-center">
              <FiCalendar className="mr-2" />
              Join Us This Sunday
            </Link>
            <Link to="/sermons" className="btn-secondary border-white text-white hover:bg-white hover:text-navy-dark inline-flex items-center">
              <FiPlayCircle className="mr-2" />
              Watch Sermons
            </Link>
            <Link to="/giving" className="btn-secondary border-white text-white hover:bg-white hover:text-navy-dark inline-flex items-center">
              <FiDollarSign className="mr-2" />
              Give Online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;