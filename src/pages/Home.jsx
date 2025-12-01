import Hero from '../components/Hero';
import ServiceTimes from '../components/ServiceTimes';
import Pillars from '../components/Pillars';
import Testimonials from '../components/Testimonials';
import { Link } from 'react-router-dom';
import { FiPlayCircle, FiCalendar, FiHeart } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <Hero />
      
      {/* Quick Stats */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '15+', label: 'Years Serving' },
              { number: '500+', label: 'Members' },
              { number: '12+', label: 'Ministries' },
              { number: '50+', label: 'Outreach Events' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-4xl font-bold text-gold">{stat.number}</div>
                <div className="text-gray-600 mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">Join Us This Week</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience God's presence and connect with our growing family
            </p>
          </div>
          <ServiceTimes />
          <div className="text-center mt-8">
            <Link to="/events" className="btn-secondary inline-flex items-center">
              <FiCalendar className="mr-2" />
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Church Pillars */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">Our Church Pillars</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The foundation upon which we build our community and ministry
            </p>
          </div>
          <Pillars />
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-navy-dark text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Join Our Family?</h2>
          <p className="text-xl mb-8 text-gold-light max-w-2xl mx-auto">
            Whether you're new to faith or looking for a church home, we welcome you with open arms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary bg-white text-navy-dark hover:bg-gold-light">
              Get Connected
            </Link>
            <Link to="/sermons" className="btn-secondary border-white text-white hover:bg-white hover:text-navy-dark inline-flex items-center">
              <FiPlayCircle className="mr-2" />
              Watch Sermons
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">What Our Members Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stories of transformation and growth in our church family
            </p>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* Prayer Request */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-2xl text-center">
          <FiHeart className="text-gold text-5xl mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-navy-dark mb-4">Need Prayer?</h2>
          <p className="text-gray-600 mb-8">
            Our intercessory team is ready to pray for you. Share your prayer request with us.
          </p>
          <Link to="/contact" className="btn-primary inline-flex items-center">
            <FiHeart className="mr-2" />
            Submit Prayer Request
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;