import { Link } from 'react-router-dom';
import { FiUsers, FiArrowRight } from 'react-icons/fi';

const MinistryCard = ({ ministry, index }) => {
  const iconColors = {
    mens: 'text-blue-500',
    womens: 'text-pink-500',
    youth: 'text-purple-500',
    children: 'text-green-500',
    worship: 'text-gold',
    outreach: 'text-red-500',
    intercessory: 'text-indigo-500'
  };

  const bgColors = {
    mens: 'from-blue-50 to-blue-100',
    womens: 'from-pink-50 to-pink-100',
    youth: 'from-purple-50 to-purple-100',
    children: 'from-green-50 to-green-100',
    worship: 'from-gold-light to-gold/20',
    outreach: 'from-red-50 to-red-100',
    intercessory: 'from-indigo-50 to-indigo-100'
  };

  const iconColor = iconColors[ministry.id] || 'text-gold';
  const bgColor = bgColors[ministry.id] || 'from-gray-50 to-gray-100';

  return (
    <div
      className={`bg-gradient-to-br ${bgColor} rounded-2xl shadow-lg p-8 card-hover h-full animate-slide-up`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start justify-between mb-6">
        <div className={`p-3 rounded-xl bg-white ${iconColor}`}>
          <FiUsers size={24} />
        </div>
        {ministry.isNew && (
          <span className="bg-gold text-white text-xs px-3 py-1 rounded-full">
            New
          </span>
        )}
      </div>

      <h3 className="text-2xl font-bold text-navy-dark mb-4">{ministry.name}</h3>
      
      <p className="text-gray-700 mb-6 flex-grow">{ministry.description}</p>

      <div className="space-y-4">
        <div className="flex items-center text-gray-600">
          <span className="font-medium mr-2">Meeting:</span>
          <span>{ministry.meetingTime}</span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <span className="font-medium mr-2">Leader:</span>
          <span>{ministry.leader}</span>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <Link
            to={`/ministries#${ministry.id}`}
            className="inline-flex items-center text-gold font-semibold hover:text-gold-dark transition-colors"
          >
            Learn More
            <FiArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MinistryCard;