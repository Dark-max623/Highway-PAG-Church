const LeaderCard = ({ leader, index }) => {
  return (
    <div
      className="animate-slide-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="bg-white rounded-xl shadow-lg overflow-hidden card-hover h-full">
        {/* Image Placeholder */}
        <div className="h-48 bg-gradient-to-br from-gold-light to-gold flex items-center justify-center">
          <span className="text-navy-dark font-bold text-lg">Leader Photo</span>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-navy-dark mb-2">{leader.name}</h3>
          <p className="text-gold font-semibold mb-4">{leader.role}</p>
          <p className="text-gray-600">{leader.bio}</p>
        </div>
      </div>
    </div>
  );
};

export default LeaderCard;