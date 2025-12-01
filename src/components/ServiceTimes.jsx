import { FiClock, FiMapPin, FiUsers } from 'react-icons/fi';

const ServiceTimes = () => {
  const services = [
    {
      day: 'Sunday',
      title: 'Main Service',
      time: '9:00 AM - 12:00 PM',
      description: 'Worship, Word, and Communion',
      icon: <FiClock className="text-gold text-2xl" />,
      highlight: true
    },
    {
      day: 'Wednesday',
      title: 'Midweek Fellowship',
      time: '6:30 PM - 8:00 PM',
      description: 'Bible Study & Prayer',
      icon: <FiUsers className="text-gold text-2xl" />
    },
    {
      day: 'Friday',
      title: 'Youth Service',
      time: '6:00 PM - 9:00 PM',
      description: 'Worship & Word for Youth',
      icon: <FiUsers className="text-gold text-2xl" />
    },
    {
      day: 'Saturday',
      title: 'Men\'s & Women\'s Fellowship',
      time: '3:00 PM - 5:00 PM',
      description: 'Monthly meetings',
      icon: <FiUsers className="text-gold text-2xl" />
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, index) => (
        <div
          key={index}
          className={`bg-white rounded-xl shadow-lg p-6 card-hover animate-slide-up ${
            service.highlight ? 'border-2 border-gold transform scale-105' : ''
          }`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-bold text-lg text-navy-dark">{service.day}</span>
            {service.icon}
          </div>
          
          <h3 className="text-xl font-bold text-navy-dark mb-2">{service.title}</h3>
          <p className="text-2xl font-bold text-gold mb-3">{service.time}</p>
          <p className="text-gray-600 mb-4">{service.description}</p>
          
          <div className="flex items-center text-gray-500">
            <FiMapPin className="mr-2" />
            <span>Main Sanctuary</span>
          </div>
          
          {service.highlight && (
            <div className="mt-4">
              <button className="w-full btn-primary">
                Plan Your Visit
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ServiceTimes;