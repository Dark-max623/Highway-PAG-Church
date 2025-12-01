import { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiSend, FiClock } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    prayerRequest: false
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    {
      icon: <FiMapPin />,
      title: 'Visit Us',
      details: ['123 Faith Avenue', 'Nairobi, Kenya'],
      link: 'https://maps.google.com'
    },
    {
      icon: <FiPhone />,
      title: 'Call Us',
      details: ['+254 712 345 678', '+254 734 567 890'],
      link: 'tel:+254712345678'
    },
    {
      icon: <FiMail />,
      title: 'Email Us',
      details: ['info@highwaypagchurch.org', 'prayer@highwaypagchurch.org'],
      link: 'mailto:info@highwaypagchurch.org'
    },
    {
      icon: <FiClock />,
      title: 'Office Hours',
      details: ['Monday - Friday: 8 AM - 5 PM', 'Saturday: 9 AM - 1 PM'],
      link: null
    }
  ];

  const subjectOptions = [
    'General Inquiry',
    'Prayer Request',
    'Ministry Information',
    'Event Registration',
    'Giving Questions',
    'Pastoral Care',
    'Other'
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy-dark to-navy-light text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We'd love to hear from you. Reach out with questions, prayer requests, or just to say hello.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center card-hover animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gold-light text-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-navy-dark mb-4">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">{detail}</p>
                  ))}
                </div>
                {info.link && (
                  <a
                    href={info.link}
                    className="inline-block mt-4 text-gold font-semibold hover:text-gold-dark transition-colors"
                  >
                    {info.title === 'Visit Us' ? 'Get Directions' : 'Contact Now'}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-navy-dark mb-6">Send Us a Message</h2>
              
              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                  Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                      placeholder="+254 712 345 678"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Subject *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    >
                      <option value="">Select a subject</option>
                      {subjectOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="prayerRequest"
                    name="prayerRequest"
                    checked={formData.prayerRequest}
                    onChange={handleChange}
                    className="text-gold rounded mr-3"
                  />
                  <label htmlFor="prayerRequest" className="text-gray-700">
                    This is a prayer request (our prayer team will pray for you)
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-lg py-4 flex items-center justify-center"
                >
                  <FiSend className="mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Map and Additional Info */}
            <div>
              <h2 className="text-2xl font-bold text-navy-dark mb-6">Find Our Location</h2>
              
              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-navy-light to-navy-dark rounded-xl shadow-lg h-64 mb-8 flex items-center justify-center">
                <div className="text-center text-white">
                  <FiMapPin className="text-4xl mx-auto mb-4" />
                  <p className="text-xl">Google Maps Integration</p>
                  <p className="text-sm opacity-80 mt-2">123 Faith Avenue, Nairobi</p>
                </div>
              </div>

              {/* Service Times */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-navy-dark mb-4">Service Times</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-700">Sunday Service</span>
                    <span className="font-semibold text-gold">9:00 AM - 12:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-700">Midweek Fellowship</span>
                    <span className="font-semibold text-gold">Wednesday, 6:30 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-700">Youth Service</span>
                    <span className="font-semibold text-gold">Friday, 6:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-700">Office Hours</span>
                    <span className="font-semibold text-gold">Mon-Fri, 8 AM - 5 PM</span>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-gold-light border border-gold rounded-xl p-6">
                <h3 className="text-xl font-bold text-navy-dark mb-4">Emergency Contact</h3>
                <p className="text-gray-700 mb-4">
                  For pastoral emergencies outside office hours, please call:
                </p>
                <div className="text-center">
                  <a
                    href="tel:+254711234567"
                    className="inline-block bg-gold text-white px-6 py-3 rounded-lg font-bold hover:bg-gold-dark transition-colors"
                  >
                    Emergency Line: +254 711 234 567
                  </a>
                  <p className="text-sm text-gray-600 mt-2">
                    Available 24/7 for urgent pastoral needs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-navy-dark mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              {
                q: 'How can I get baptized at Highway PAG Church?',
                a: 'We offer baptism classes quarterly. Contact our pastoral team or attend our next baptism orientation Sunday.'
              },
              {
                q: 'Do you offer counseling services?',
                a: 'Yes, we provide biblical counseling for individuals, couples, and families. Schedule an appointment through our office.'
              },
              {
                q: 'How can I join a small group?',
                a: 'Visit our Ministries page to find a small group that fits your schedule and location, or contact our discipleship coordinator.'
              },
              {
                q: 'Are there opportunities to serve?',
                a: 'Absolutely! We have various ministry teams looking for volunteers. Fill out the ministry interest form on our website.'
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors font-semibold text-navy-dark">
                  {faq.q}
                </button>
                <div className="p-4 bg-white">
                  <p className="text-gray-700">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;