import React, { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../utils/constants';
import useResponsive from '../../hooks/useResponsive';

const Testimonials = () => {
  const { isMobile } = useResponsive();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleTestimonialClick = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
    
    setTimeout(() => {
      setIsAutoPlaying(true);
    }, 10000);
  };

  const renderStars = () => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`${isMobile ? 'text-3xl' : 'text-4xl'} font-bold text-gray-900 mb-4`}>
            Success Stories
          </h2>
          <p className={`${isMobile ? 'text-lg' : 'text-xl'} text-gray-600`}>
            Hear from our students who achieved their dream IELTS scores
          </p>
        </div>

        {isMobile ? (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-md mx-auto">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  {TESTIMONIALS[currentTestimonial].avatar}
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">{TESTIMONIALS[currentTestimonial].name}</h4>
                  <p className="text-gray-600 text-sm">{TESTIMONIALS[currentTestimonial].country}</p>
                </div>
                <div className="ml-auto">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Band {TESTIMONIALS[currentTestimonial].score}
                  </span>
                </div>
              </div>
              
              <div className="flex mb-4">
                {renderStars()}
              </div>
              
              <div className="relative">
                <Quote className="w-8 h-8 text-blue-200 absolute -top-2 -left-2" />
                <p className="text-gray-700 leading-relaxed italic pl-6">
                  "{TESTIMONIALS[currentTestimonial].text}"
                </p>
              </div>
            </div>

            <div className="flex justify-center space-x-2">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleTestimonialClick(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    currentTestimonial === index ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                onClick={() => handleTestimonialClick(index)}
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform duration-300">
                    {testimonial.avatar}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.country}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold group-hover:bg-green-200 transition-colors duration-300">
                      Band {testimonial.score}
                    </span>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {renderStars()}
                </div>
                
                <div className="relative">
                  <Quote className="w-8 h-8 text-blue-200 absolute -top-2 -left-2 group-hover:text-blue-300 transition-colors duration-300" />
                  <p className="text-gray-700 leading-relaxed italic pl-6">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
            <h3 className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold mb-4`}>
              Ready to Join Our Success Stories?
            </h3>
            <p className={`${isMobile ? 'text-base' : 'text-lg'} mb-6 opacity-90`}>
              Start your IELTS preparation journey today and achieve your target band score
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;