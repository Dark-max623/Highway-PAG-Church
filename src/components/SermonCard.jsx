import { FiPlay, FiCalendar, FiUser, FiDownload } from 'react-icons/fi';

const SermonCard = ({ sermon, index }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Sermon Thumbnail */}
      <div className="relative h-48 bg-gradient-to-br from-navy-light to-navy-dark">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
            <FiPlay size={24} className="text-navy-dark ml-1" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <span className="text-white text-sm font-medium">{sermon.duration}</span>
        </div>
      </div>

      {/* Sermon Details */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold px-3 py-1 bg-gold-light text-gold-dark rounded-full">
            {sermon.category}
          </span>
          <span className="text-sm text-gray-500">{sermon.date}</span>
        </div>

        <h3 className="text-xl font-bold text-navy-dark mb-3">{sermon.title}</h3>
        
        <div className="flex items-center text-gray-600 mb-4">
          <FiUser className="mr-2 text-gold" />
          <span>{sermon.speaker}</span>
        </div>

        <p className="text-gray-700 mb-6 line-clamp-2">{sermon.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center text-gray-600 hover:text-gold transition-colors">
              <FiPlay className="mr-1" />
              <span className="text-sm">Watch</span>
            </button>
            <button className="flex items-center text-gray-600 hover:text-gold transition-colors">
              <FiDownload className="mr-1" />
              <span className="text-sm">Download</span>
            </button>
          </div>
          
          <a
            href="#"
            className="text-sm text-gold font-semibold hover:text-gold-dark"
          >
            Notes
          </a>
        </div>
      </div>
    </div>
  );
};

export default SermonCard;