import { FiCalendar, FiMapPin, FiClock, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const EventCard = ({ event, index }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Event Header with Date */}
      <div className="bg-gradient-to-r from-gold to-gold-dark text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FiCalendar className="mr-2" />
            <span className="font-bold">{event.date}</span>
          </div>
          {event.category && (
            <span className="bg-white/20 text-xs px-3 py-1 rounded-full">
              {event.category}
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold mt-2">{event.title}</h3>
      </div>

      {/* Event Details */}
      <div className="p-6">
        <p className="text-gray-600 mb-4">{event.description}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-700">
            <FiClock className="mr-3 text-gold" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center text-gray-700">
            <FiMapPin className="mr-3 text-gold" />
            <span>{event.location}</span>
          </div>
          {event.speaker && (
            <div className="flex items-center text-gray-700">
              <FiUser className="mr-3 text-gold" />
              <span>Speaker: {event.speaker}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          {event.registerLink ? (
            <Link
              to={event.registerLink}
              className="btn-primary text-center flex-1"
            >
              Register Now
            </Link>
          ) : (
            <button className="btn-primary flex-1">
              Learn More
            </button>
          )}
          
          {event.isUpcoming && (
            <button className="btn-secondary flex-1">
              Add to Calendar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;