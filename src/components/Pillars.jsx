import { FiMusic, FiBookOpen, FiGlobe, FiUsers } from 'react-icons/fi';

const Pillars = () => {
  const pillars = [
    {
      title: 'Worship',
      description: 'Encountering God through passionate worship and prayer',
      icon: <FiMusic className="text-4xl text-gold" />,
      verse: 'John 4:24',
      color: 'from-gold-light to-gold'
    },
    {
      title: 'Discipleship',
      description: 'Growing in faith and knowledge of God\'s Word',
      icon: <FiBookOpen className="text-4xl text-gold" />,
      verse: 'Matthew 28:19',
      color: 'from-blue-50 to-blue-100'
    },
    {
      title: 'Outreach',
      description: 'Sharing the love of Christ with our community',
      icon: <FiGlobe className="text-4xl text-gold" />,
      verse: 'Mark 16:15',
      color: 'from-green-50 to-green-100'
    },
    {
      title: 'Youth Empowerment',
      description: 'Equipping the next generation for God\'s purpose',
      icon: <FiUsers className="text-4xl text-gold" />,
      verse: '1 Timothy 4:12',
      color: 'from-purple-50 to-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {pillars.map((pillar, index) => (
        <div
          key={index}
          className="animate-slide-up"
          style={{ animationDelay: `${index * 150}ms` }}
        >
          <div className={`bg-gradient-to-br ${pillar.color} rounded-2xl p-8 h-full card-hover`}>
            <div className="mb-6">
              {pillar.icon}
            </div>
            <h3 className="text-2xl font-bold text-navy-dark mb-4">{pillar.title}</h3>
            <p className="text-gray-700 mb-6">{pillar.description}</p>
            <div className="mt-auto">
              <p className="text-sm text-gray-500 italic">{pillar.verse}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Pillars;