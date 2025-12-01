import { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Member for 5 years',
      content: 'Highway PAG Church has been a spiritual home where I\'ve grown in faith and found genuine community. The teachings have transformed my life.',
      rating: 5
    },
    {
      name: 'John K.',
      role: 'Youth Leader',
      content: 'The youth ministry has impacted so many young lives. Seeing our youth grow in Christ is the greatest blessing.',
      rating: 5
    },
    {
      name: 'Grace W.',
      role: 'New Member',
      content: 'From my first visit, I felt welcomed and loved. The worship is powerful and the messages are life-changing.',
      rating: 5
    },
    {
      name: 'David R.',
      role: 'Men\'s Ministry',
      content: 'The fellowship among brothers has strengthened my walk with God. This church is truly a place of transformation.',
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
        {/* Navigation Buttons */}
        <button
          onClick={prevTestimonial}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-gold text-white p-2 rounded-full hover:bg-gold-dark transition-colors z-10"
        >
          <FiChevronLeft size={24} />
        </button>
        
        <button
          onClick={nextTestimonial}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-gold text-white p-2 rounded-full hover:bg-gold-dark transition-colors z-10"
        >
          <FiChevronRight size={24} />
        </button>

        {/* Testimonial Content */}
        <div className="text-center">
          {/* Stars */}
          <div className="flex justify-center mb-6">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <FiStar key={i} className="text-gold fill-current" size={24} />
            ))}
          </div>

          {/* Quote */}
          <p className="text-xl italic text-gray-700 mb-8">
            "{testimonials[currentIndex].content}"
          </p>

          {/* Author */}
          <div>
            <h4 className="text-xl font-bold text-navy-dark">{testimonials[currentIndex].name}</h4>
            <p className="text-gray-600">{testimonials[currentIndex].role}</p>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-gold' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;