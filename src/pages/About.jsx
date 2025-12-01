import { useState } from 'react';
import LeaderCard from '../components/LeaderCard';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  const tabs = [
    { id: 'mission', label: 'Mission & Vision' },
    { id: 'values', label: 'Core Values' },
    { id: 'history', label: 'Our History' },
    { id: 'beliefs', label: 'Our Beliefs' },
  ];

  const leaders = [
    {
      name: 'Pastor John Mwangi',
      role: 'Senior Pastor',
      bio: 'With over 20 years of ministry experience, Pastor John is passionate about preaching the Gospel and mentoring leaders.',
      image: '/images/pastor.jpg'
    },
    {
      name: 'Elder Grace Wanjiku',
      role: 'Church Elder',
      bio: 'Serving the church for 15 years, Elder Grace oversees women\'s ministry and community outreach.',
      image: '/images/elder.jpg'
    },
    {
      name: 'David Omondi',
      role: 'Youth Pastor',
      bio: 'Dynamic youth leader focused on empowering the next generation through biblical teaching and mentorship.',
      image: '/images/youth-pastor.jpg'
    },
    {
      name: 'Sarah Akinyi',
      role: 'Worship Director',
      bio: 'Leading worship for 8 years, Sarah brings a heart of worship and excellence to our services.',
      image: '/images/worship-director.jpg'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy-dark to-navy-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Highway PAG Church</h1>
          <p className="text-xl max-w-3xl mx-auto">
            A community of believers committed to worship, discipleship, and transforming lives through Christ.
          </p>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="sticky top-16 bg-white shadow-md z-40">
        <div className="container mx-auto">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'text-gold border-b-2 border-gold'
                    : 'text-gray-600 hover:text-gold'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          
          {/* Mission & Vision */}
          {activeTab === 'mission' && (
            <div className="max-w-4xl mx-auto animate-slide-up">
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-navy-dark mb-6">Our Mission</h2>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    To empower believers and transform lives through the power of Jesus Christ, 
                    creating disciples who worship passionately, serve faithfully, and reach the world effectively.
                  </p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-navy-dark mb-6">Our Vision</h2>
                  <p className="text-xl text-gray-700 leading-relaxed">
                    To be a thriving spiritual community where every person encounters God, 
                    grows in faith, and impacts their world for Christ, multiplying disciples 
                    and churches across our region and beyond.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Core Values */}
          {activeTab === 'values' && (
            <div className="max-w-4xl mx-auto animate-slide-up">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Biblical Authority',
                    description: 'We believe the Bible is God\'s inspired Word and our final authority in all matters of faith and practice.'
                  },
                  {
                    title: 'Authentic Worship',
                    description: 'We pursue God\'s presence through passionate worship that honors Him and transforms us.'
                  },
                  {
                    title: 'Intentional Discipleship',
                    description: 'We are committed to helping every believer grow in spiritual maturity and Christ-like character.'
                  },
                  {
                    title: 'Loving Community',
                    description: 'We cultivate authentic relationships where people are known, loved, and supported.'
                  },
                  {
                    title: 'Spiritual Empowerment',
                    description: 'We rely on the Holy Spirit\'s power for ministry and personal transformation.'
                  },
                  {
                    title: 'Generous Service',
                    description: 'We serve God and others with excellence, generosity, and joy.'
                  }
                ].map((value, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-6 card-hover">
                    <h3 className="text-xl font-bold text-gold mb-4">{value.title}</h3>
                    <p className="text-gray-700">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* History */}
          {activeTab === 'history' && (
            <div className="max-w-4xl mx-auto animate-slide-up">
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                <h2 className="text-3xl font-bold text-navy-dark mb-8">Our Journey</h2>
                
                <div className="space-y-8">
                  <div className="border-l-4 border-gold pl-6 py-2">
                    <div className="text-gold font-bold">2008</div>
                    <h3 className="text-xl font-bold text-navy-dark mt-2">The Beginning</h3>
                    <p className="text-gray-700 mt-2">
                      Highway PAG Church started with 15 faithful believers meeting in a small rented hall, 
                      committed to building a church that would impact the community.
                    </p>
                  </div>

                  <div className="border-l-4 border-gold pl-6 py-2">
                    <div className="text-gold font-bold">2012</div>
                    <h3 className="text-xl font-bold text-navy-dark mt-2">First Building</h3>
                    <p className="text-gray-700 mt-2">
                      God blessed us with our first permanent building, enabling us to expand our ministries 
                      and serve more people effectively.
                    </p>
                  </div>

                  <div className="border-l-4 border-gold pl-6 py-2">
                    <div className="text-gold font-bold">2018</div>
                    <h3 className="text-xl font-bold text-navy-dark mt-2">Decade of Growth</h3>
                    <p className="text-gray-700 mt-2">
                      Celebrating 10 years of ministry, we launched multiple outreach programs and planted 
                      our first satellite church in the neighboring community.
                    </p>
                  </div>

                  <div className="border-l-4 border-gold pl-6 py-2">
                    <div className="text-gold font-bold">Present</div>
                    <h3 className="text-xl font-bold text-navy-dark mt-2">Thriving Community</h3>
                    <p className="text-gray-700 mt-2">
                      Today, we are a vibrant community of over 500 believers, with 12 active ministries, 
                      impacting lives and spreading the Gospel throughout our region.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Beliefs */}
          {activeTab === 'beliefs' && (
            <div className="max-w-4xl mx-auto animate-slide-up">
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                <h2 className="text-3xl font-bold text-navy-dark mb-8">What We Believe</h2>
                
                <div className="space-y-6">
                  {[
                    'We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.',
                    'We believe Jesus Christ is the Son of God, who died for our sins and rose again, offering salvation to all who believe.',
                    'We believe the Bible is the inspired, infallible Word of God and our supreme authority.',
                    'We believe in the present ministry of the Holy Spirit, empowering believers for life and service.',
                    'We believe in the spiritual unity of believers in our Lord Jesus Christ.',
                    'We believe in the Great Commission to make disciples of all nations.',
                    'We believe in the personal return of Jesus Christ and the resurrection of both the saved and the lost.'
                  ].map((belief, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-gold rounded-full mt-2 mr-4"></div>
                      <p className="text-gray-700 text-lg">{belief}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dedicated servants leading with integrity, wisdom, and a heart for God's people
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((leader, index) => (
              <LeaderCard key={index} leader={leader} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Church Photos */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-dark mb-4">Church Life in Pictures</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Moments of worship, fellowship, and service that define our community
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-square bg-gradient-to-br from-gold-light to-gold flex items-center justify-center">
                  <span className="text-navy-dark font-bold">Church Activity {index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;