import React, { useState, useEffect } from "react";
import { Users, CheckCircle, Award, Clock, ChevronRight } from "lucide-react";
import { FEATURES } from "../../utils/constants";
import useResponsive from "../../hooks/useResponsive";

const FeatureCards = () => {
  const { isMobile, isTablet } = useResponsive();
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCards((prev) => {
        if (prev.length < FEATURES.length) {
          return [...prev, prev.length];
        }
        clearInterval(timer);
        return prev;
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  const getIcon = (iconName) => {
    const iconProps = { className: "w-8 h-8" };
    switch (iconName) {
      case "Users":
        return <Users {...iconProps} />;
      case "CheckCircle":
        return <CheckCircle {...iconProps} />;
      case "Award":
        return <Award {...iconProps} />;
      case "Clock":
        return <Clock {...iconProps} />;
      default:
        return <CheckCircle {...iconProps} />;
    }
  };

  const getGridClasses = () => {
    if (isMobile) return "grid-cols-1 gap-6";
    if (isTablet) return "grid-cols-2 gap-6";
    return "lg:grid-cols-4 gap-8";
  };

  const handleLearnMore = (featureTitle) => {
    console.log(`Learn more about: ${featureTitle}`);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className={`${
              isMobile ? "text-3xl" : "text-4xl"
            } font-bold text-gray-900 mb-4`}
          >
            Why Choose EliteIELTS?
          </h2>
          <p
            className={`${
              isMobile ? "text-lg" : "text-xl"
            } text-gray-600 max-w-3xl mx-auto`}
          >
            Our cutting-edge platform combines expert teaching methods with AI
            technology to deliver personalized IELTS preparation experience.
          </p>
        </div>

        <div className={`grid ${getGridClasses()}`}>
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className={`group hover:transform hover:-translate-y-2 transition-all duration-300 ${
                visibleCards.includes(index)
                  ? "animate-fade-in-up"
                  : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 h-full flex flex-col">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {getIcon(feature.icon)}
                </div>

                <h3
                  className={`${
                    isMobile ? "text-lg" : "text-xl"
                  } font-bold text-gray-900 mb-4`}
                >
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed flex-grow">
                  {feature.description}
                </p>

                <div className="mt-6">
                  <button
                    onClick={() => handleLearnMore(feature.title)}
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 cursor-pointer transition-colors duration-200 group/btn"
                  >
                    Learn more
                    <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "10,000+", label: "Students Taught" },
            { number: "8.2", label: "Average Band Score" },
            { number: "98%", label: "Success Rate" },
            { number: "30+", label: "Countries Served" },
          ].map((stat, index) => (
            <div key={index} className="group">
              <div
                className={`text-3xl font-bold text-blue-600 mb-2 ${
                  visibleCards.length === FEATURES.length ? "animate-pulse" : ""
                }`}
              >
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
