import { useState } from 'react';
import SermonCard from '../components/SermonCard';
import { FiFilter, FiSearch, FiPlayCircle } from 'react-icons/fi';

const Sermons = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const sermons = [
    {
      id: 1,
      title: 'The Power of Faith in Difficult Times',
      speaker: 'Pastor John Mwangi',
      date: 'Nov 26, 2024',
      duration: '45:20',
      category: 'Sunday Sermon',
      description: 'Exploring how faith sustains us through life\'s challenges and brings victory.'
    },
    {
      id: 2,
      title: 'Youth: Called to Make a Difference',
      speaker: 'David Omondi',
      date: 'Nov 24, 2024',
      duration: '38:15',
      category: 'Youth Sermon',
      description: 'Understanding your purpose and calling as a young believer in today\'s world.'
    },
    {
      id: 3,
      title: 'Walking in the Spirit',
      speaker: 'Pastor John Mwangi',
      date: 'Nov 19, 2024',
      duration: '52:10',
      category: 'Midweek Sermon',
      description: 'Practical guidance on living a Spirit-filled life daily.'
    },
    {
      id: 4,
      title: 'Women of Purpose',
      speaker: 'Elder Grace Wanjiku',
      date: 'Nov 17, 2024',
      duration: '41:30',
      category: 'Sunday Sermon',
      description: 'Discovering God\'s unique purpose for women in the kingdom.'
    },
    {
      id: 5,
      title: 'Financial Wisdom from Proverbs',
      speaker: 'Guest Speaker',
      date: 'Nov 12, 2024',
      duration: '49:45',
      category: 'Midweek Sermon',
      description: 'Biblical principles for financial stewardship and prosperity.'
    },
    {
      id: 6,
      title: 'The Armor of God',
      speaker: 'Pastor John Mwangi',
      date: 'Nov 10, 2024',
      duration: '55:20',
      category: 'Sunday Sermon',
      description: 'Understanding and applying the full armor of God in spiritual warfare.'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Sermons' },
    { id: 'sunday', label: 'Sunday Sermons' },
    { id: 'youth', label: 'Youth Sermons' },
    { id: 'midweek', label: 'Midweek Sermons' },
    { id: 'series', label: 'Series' }
  ];

  const filteredSermons = sermons.filter(sermon => {
    if (activeFilter === 'all') return true;
    return sermon.category.toLowerCase().includes(activeFilter.toLowerCase());
  }).filter(sermon => 
    sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sermon.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy-dark to-navy-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <FiPlayCircle className="text-5xl mx-auto mb-6 text-gold" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Sermons & Teachings</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Grow in faith through biblical teaching, available anytime, anywhere.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            <div className="relative w-full md:w-96">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search sermons by title, speaker, or topic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-4">
              <FiFilter className="text-gray-600" />
              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-2 rounded-full text-sm transition-colors ${
                      activeFilter === filter.id
                        ? 'bg-gold text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sermons Grid */}
          {filteredSermons.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSermons.map((sermon, index) => (
                <SermonCard key={sermon.id} sermon={sermon} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FiSearch className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">No sermons found</h3>
              <p className="text-gray-600">Try changing your search or filter criteria.</p>
            </div>
          )}

          {/* Audio Sermons Section */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-navy-dark mb-6">Audio Only Sermons</h2>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="space-y-4">
                {sermons.slice(0, 3).map((sermon) => (
                  <div key={`audio-${sermon.id}`} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gold-light rounded-full flex items-center justify-center">
                        <FiPlayCircle className="text-gold" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy-dark">{sermon.title}</h4>
                        <p className="text-sm text-gray-600">{sermon.speaker} • {sermon.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-500 text-sm">{sermon.duration}</span>
                      <button className="text-gold hover:text-gold-dark">
                        <FiPlayCircle size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Subscription */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-navy-dark mb-4">Subscribe to Our Podcast</h2>
          <p className="text-gray-600 mb-8">
            Never miss a sermon. Subscribe on your favorite podcast platform.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Apple Podcasts', 'Spotify', 'Google Podcasts', 'YouTube'].map((platform) => (
              <button
                key={platform}
                className="bg-gray-50 hover:bg-gray-100 p-4 rounded-xl transition-colors"
              >
                <div className="font-semibold text-navy-dark">{platform}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sermons;