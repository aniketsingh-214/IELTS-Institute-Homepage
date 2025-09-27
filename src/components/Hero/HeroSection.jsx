import React, { useState, useEffect } from "react";
import { CheckCircle, Award, PlayCircle } from "lucide-react";
import useResponsive from "../../hooks/useResponsive";

const HeroSection = () => {
  const { isMobile, isTablet } = useResponsive();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStartTrial = () => {
    console.log("Start trial clicked");
  };

  const handleWatchDemo = () => {
    console.log("Watch demo clicked");
  };

  return (
    <section
      id="home"
      className="pt-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className={`grid ${
            isMobile ? "grid-cols-1 gap-8" : "lg:grid-cols-2 gap-12"
          } items-center`}
        >
          <div
            className={`${
              isMobile ? "text-center" : "text-center lg:text-left"
            } ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            <h1
              className={`${
                isMobile ? "text-4xl" : "text-4xl md:text-6xl"
              } font-bold text-gray-900 leading-tight mb-6`}
            >
              Achieve Your Dream
              <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                IELTS Score
              </span>
            </h1>

            <p
              className={`${
                isMobile ? "text-lg" : "text-xl"
              } text-gray-600 mb-8 leading-relaxed max-w-2xl ${
                isMobile ? "mx-auto" : "lg:mx-0"
              }`}
            >
              Join thousands of successful students who achieved their target
              IELTS band score with our expert guidance, AI-powered practice
              tests, and personalized study plans.
            </p>

            <div
              className={`mb-8 flex ${
                isMobile ? "flex-col gap-4" : "flex-col sm:flex-row gap-4"
              } ${
                isMobile ? "items-stretch" : "justify-center lg:justify-start"
              }`}
            >
              <button
                onClick={handleStartTrial}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center"
              >
                <PlayCircle className="w-5 h-5 mr-2" />
                Start Free Trial
              </button>

              <button
                onClick={handleWatchDemo}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:bg-blue-50"
              >
                Watch Demo
              </button>
            </div>

            <div
              className={`flex ${
                isMobile
                  ? "flex-col gap-4 items-center"
                  : "items-center justify-center lg:justify-start space-x-6"
              } text-sm text-gray-600`}
            >
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>Instant Access</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span>10,000+ Happy Students</span>
              </div>
            </div>
          </div>
          <div
            className={`relative ${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            <div className="relative mx-auto max-w-md">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                <div className="relative z-10">
                  <div className="bg-white rounded-lg p-6 text-gray-900 shadow-lg">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold text-gray-600">
                        IELTS Band Score
                      </span>
                      <Award className="w-6 h-6 text-yellow-500" />
                    </div>
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      8.5
                    </div>
                    <div className="text-sm text-gray-600 mb-4">
                      Average student improvement
                    </div>
                    <div className="space-y-2">
                      {[
                        { skill: "Speaking", score: "8.0", width: "80%" },
                        { skill: "Writing", score: "8.5", width: "85%" },
                        { skill: "Reading", score: "9.0", width: "90%" },
                        { skill: "Listening", score: "8.5", width: "85%" },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center"
                        >
                          <div className="flex items-center flex-1">
                            <span className="text-xs text-gray-500 w-16">
                              {item.skill}
                            </span>
                            <div className="flex-1 mx-2 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-1000"
                                style={{ width: isVisible ? item.width : "0%" }}
                              ></div>
                            </div>
                          </div>
                          <span className="text-xs font-semibold text-gray-800">
                            {item.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                    ✓ Success Guaranteed
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -left-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="text-2xl font-bold text-blue-600">98%</div>
                <div className="text-xs text-gray-600">Success Rate</div>
              </div>

              <div className="absolute -bottom-6 -left-8 bg-white rounded-lg p-4 shadow-lg">
                <div className="text-2xl font-bold text-green-600">30+</div>
                <div className="text-xs text-gray-600">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
