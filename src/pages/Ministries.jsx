import { useState } from 'react';
import MinistryCard from '../components/MinistryCard';
import { FiUsers, FiTarget } from 'react-icons/fi';

const Ministries = () => {
  const ministries = [
    {
      id: 'mens',
      name: 'Men\'s Ministry',
      description: 'Equipping men to be spiritual leaders in their homes, workplaces, and community through biblical teaching and fellowship.',
      meetingTime: 'Every 2nd Saturday, 3:00 PM',
      leader: 'Elder David Kimani',
      isNew: false
    },
    {
      id: 'womens',
      name: 'Women\'s Ministry',
      description: 'A community of women growing together in faith, supporting one another, and serving the church and community.',
      meetingTime: 'Every 1st Saturday, 10:00 AM',
      leader: 'Elder Grace Wanjiku',
      isNew: true
    },
    {
      id: 'youth',
      name: 'Youth Ministry',
      description: 'Empowering young people (13-25) to live for Christ through dynamic worship, relevant teaching, and authentic community.',
      meetingTime: 'Every Friday, 6:00 PM',
      leader: 'David Omondi',
      isNew: false
    },
    {
      id: 'children',
      name: 'Children\'s Ministry',
      description: 'Nurturing children (0-12) in the faith through age-appropriate teaching, worship, and fun activities.',
      meetingTime: 'Every Sunday, 9:00 AM',
      leader: 'Sarah Johnson',
      isNew: false
    },
    {
      id: 'worship',
      name: 'Worship Team',
      description: 'Leading the church into God\'s presence through passionate worship and musical excellence.',
      meetingTime: 'Thursdays, 5:00 PM & Sundays, 7:30 AM',
      leader: 'Sarah Akinyi',
      isNew: false
    },
    {
      id: 'outreach',
      name: 'Outreach Team',
      description: 'Sharing the love of Christ through community service, evangelism, and missions both locally and globally.',
      meetingTime: 'Every 3rd Saturday, 8:00 AM',
      leader: 'John Mwangi',
      isNew: true
    },
    {
      id: 'intercessory',
      name: 'Intercessory Prayer',
      description: 'A dedicated team covering the church, leadership, and members in prayer, and interceding for our nation.',
      meetingTime: 'Daily Morning Prayer: 6:00 AM',
      leader: 'Prayer Team',
      isNew: false
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy-dark to-navy-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <FiUsers className="text-5xl mx-auto mb-6 text-gold" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Ministries</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover opportunities to serve, grow, and connect with others in our church family.
          </p>
        </div>
      </section>

      {/* Ministry Overview */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <FiTarget className="text-4xl text-gold mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-navy-dark mb-4">Find Your Place to Serve</h2>
            <p className="text-gray-600">
              Each ministry at Highway PAG Church is designed to help you grow in your faith, 
              develop your gifts, and make a difference in the lives of others. 
              Whether you're passionate about worship, teaching, service, or prayer, 
              there's a place for you.
            </p>
          </div>

          {/* Ministries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((ministry, index) => (
              <MinistryCard key={ministry.id} ministry={ministry} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* How to Get Involved */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">How to Get Involved</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ready to join a ministry? Here's how you can get started:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Explore',
                description: 'Browse through our ministries and prayerfully consider where your gifts and passions align.',
                icon: '🔍'
              },
              {
                step: '2',
                title: 'Connect',
                description: 'Attend a ministry meeting or event to meet the team and learn more about their work.',
                icon: '🤝'
              },
              {
                step: '3',
                title: 'Serve',
                description: 'Complete any required training and begin serving in your chosen ministry.',
                icon: '🙌'
              }
            ].map((step, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 text-center card-hover animate-slide-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="text-gold text-lg font-bold mb-2">Step {step.step}</div>
                <h3 className="text-xl font-bold text-navy-dark mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministry Signup Form */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-navy-dark mb-6 text-center">Ministry Interest Form</h2>
            <p className="text-gray-600 mb-8 text-center">
              Let us know which ministries you're interested in, and we'll help you get connected.
            </p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                  placeholder="+254 712 345 678"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Ministries of Interest</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {ministries.map((ministry) => (
                    <label key={ministry.id} className="flex items-center space-x-2">
                      <input type="checkbox" className="text-gold rounded" />
                      <span className="text-gray-700">{ministry.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Tell us about your interests and gifts</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                  placeholder="What are you passionate about? What skills or gifts would you like to use?"
                ></textarea>
              </div>

              <button type="submit" className="w-full btn-primary">
                Submit Interest Form
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ministries;