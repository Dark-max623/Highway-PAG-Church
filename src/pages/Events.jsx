import { useState } from 'react';
import EventCard from '../components/EventCard';
import { FiFilter, FiSearch, FiCalendar } from 'react-icons/fi';

const Events = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const events = [
    {
      id: 1,
      title: 'Sunday Worship Service',
      date: 'Every Sunday',
      time: '9:00 AM - 12:00 PM',
      location: 'Main Sanctuary',
      description: 'Join us for powerful worship, inspiring message, and community fellowship.',
      category: 'Weekly',
      speaker: 'Pastor John Mwangi',
      registerLink: '/events/sunday-service',
      isUpcoming: true
    },
    {
      id: 2,
      title: 'Youth Revival Night',
      date: 'December 15, 2024',
      time: '6:00 PM - 9:00 PM',
      location: 'Youth Hall',
      description: 'A night of worship, word, and fire for the youth. Special guest speaker from Nairobi.',
      category: 'Youth',
      speaker: 'Evangelist Mark Otieno',
      registerLink: '/events/youth-revival',
      isUpcoming: true
    },
    {
      id: 3,
      title: 'Women\'s Conference 2024',
      date: 'January 20-22, 2024',
      time: '8:00 AM - 5:00 PM',
      location: 'Church Conference Hall',
      description: 'Annual women\'s conference with theme "Radiant in Christ". Workshops, worship, and fellowship.',
      category: 'Women',
      speaker: 'Rev. Sarah Johnson',
      registerLink: '/events/womens-conference',
      isUpcoming: true
    },
    {
      id: 4,
      title: 'Men\'s Breakfast Fellowship',
      date: 'December 10, 2024',
      time: '8:00 AM - 10:00 AM',
      location: 'Church Dining Hall',
      description: 'Monthly men\'s gathering for prayer, breakfast, and biblical discussion.',
      category: 'Men',
      speaker: 'Elder David Kimani',
      registerLink: '/events/mens-breakfast',
      isUpcoming: true
    },
    {
      id: 5,
      title: 'Christmas Carols Service',
      date: 'December 24, 2024',
      time: '6:00 PM - 8:00 PM',
      location: 'Main Sanctuary',
      description: 'Celebrate the birth of Christ with traditional and contemporary Christmas carols.',
      category: 'Seasonal',
      speaker: 'Worship Team',
      registerLink: '/events/christmas-carols',
      isUpcoming: true
    },
    {
      id: 6,
      title: 'New Year\'s Eve Service',
      date: 'December 31, 2024',
      time: '10:00 PM - 1:00 AM',
      location: 'Main Sanctuary',
      description: 'Watch night service with prayer, worship, and thanksgiving for the new year.',
      category: 'Seasonal',
      speaker: 'Pastoral Team',
      registerLink: '/events/new-years-eve',
      isUpcoming: true
    }
  ];

  const filters = [
    { id: 'all', label: 'All Events' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'youth', label: 'Youth' },
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'seasonal', label: 'Seasonal' }
  ];

  const filteredEvents = events.filter(event => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'upcoming') return event.isUpcoming;
    return event.category.toLowerCase() === activeFilter.toLowerCase();
  }).filter(event => 
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy-dark to-navy-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <FiCalendar className="text-5xl mx-auto mb-6 text-gold" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Church Events</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Join us for worship, fellowship, and transformative gatherings throughout the year.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
              <div className="relative w-full md:w-96">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center text-gray-700">
                <FiFilter className="mr-2" />
                <span className="font-medium">Filter by:</span>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full transition-colors ${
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

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredEvents.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FiCalendar className="text-6xl text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-700 mb-2">No events found</h3>
              <p className="text-gray-600">Try changing your search or filter criteria.</p>
            </div>
          )}

          {/* Calendar View Link */}
          <div className="mt-12 text-center">
            <button className="btn-secondary inline-flex items-center">
              <FiCalendar className="mr-2" />
              View Calendar
            </button>
            <p className="text-gray-600 mt-4">
              Want to host an event? <a href="/contact" className="text-gold font-semibold hover:underline">Contact us</a>
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events Highlight */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">Featured Event</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't miss our upcoming annual conference
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-gold to-gold-dark rounded-2xl overflow-hidden shadow-xl">
              <div className="md:flex">
                <div className="md:w-1/3 bg-navy-dark p-8 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold mb-2">20-22</div>
                    <div className="text-lg font-semibold">JAN</div>
                    <div className="text-lg mt-2">2024</div>
                  </div>
                </div>
                <div className="md:w-2/3 p-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Annual Church Conference 2024</h3>
                  <p className="text-white/90 mb-6">
                    Three days of powerful teaching, worship, and fellowship. Theme: "Building on the Rock".
                    Special guest speakers from across the region.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="btn-primary bg-white text-navy-dark hover:bg-gray-100">
                      Register Now
                    </button>
                    <button className="btn-secondary border-white text-white hover:bg-white hover:text-navy-dark">
                      Download Brochure
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Subscription */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-navy-dark mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8">
            Get notifications about upcoming events and special services
          </p>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              />
              <button type="submit" className="w-full btn-primary">
                Subscribe to Event Updates
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-4">
              We'll send you weekly updates about church events and activities
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;