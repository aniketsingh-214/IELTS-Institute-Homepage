import React from "react";
import {
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { CONTACT_INFO, LOGO_TEXT, SOCIAL_LINKS } from "../../utils/constants";
import useResponsive from "../../hooks/useResponsive";

const Footer = () => {
  const { isMobile } = useResponsive();

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#courses", label: "Courses" },
    { href: "#about", label: "About Us" },
    { href: "#contact", label: "Contact" },
  ];

  const courses = [
    { href: "#", label: "IELTS General" },
    { href: "#", label: "IELTS Academic" },
    { href: "#", label: "Speaking Practice" },
    { href: "#", label: "Mock Tests" },
  ];

  const socialIcons = [
    { icon: Facebook, href: SOCIAL_LINKS.facebook, label: "Facebook" },
    { icon: Twitter, href: SOCIAL_LINKS.twitter, label: "Twitter" },
    { icon: Instagram, href: SOCIAL_LINKS.instagram, label: "Instagram" },
    { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
  ];

  const handleLinkClick = (href, label) => {
    console.log(`Navigate to: ${label} (${href})`);
  };

  const handleSocialClick = (platform) => {
    console.log(`Open ${platform} social media`);
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`grid ${
              isMobile
                ? "grid-cols-1 gap-8 text-center"
                : "md:grid-cols-2 lg:grid-cols-4 gap-8"
            }`}
          >
            <div className={isMobile ? "mb-8" : ""}>
              <div
                className={`flex items-center ${
                  isMobile ? "justify-center" : ""
                } mb-4`}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="ml-2 text-xl font-bold">
                  {LOGO_TEXT.primary}
                  <span className="text-blue-400">{LOGO_TEXT.secondary}</span>
                </span>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Empowering students worldwide to achieve their IELTS goals with
                cutting-edge AI technology and expert guidance.
              </p>

              <div
                className={`flex space-x-4 ${isMobile ? "justify-center" : ""}`}
              >
                {socialIcons.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleSocialClick(social.label)}
                      className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 group"
                      aria-label={`Visit our ${social.label}`}
                    >
                      <IconComponent className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-6 text-lg">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleLinkClick(link.href, link.label)}
                      className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 h-0.5 bg-blue-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-6 text-lg">Courses</h3>
              <ul className="space-y-3">
                {courses.map((course, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleLinkClick(course.href, course.label)}
                      className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 h-0.5 bg-blue-400 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2"></span>
                      {course.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-6 text-lg">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-400">
                  <Mail className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-blue-400" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="flex items-start text-gray-400">
                  <Phone className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-blue-400" />
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </li>
                <li className="flex items-start text-gray-400">
                  <MapPin className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-blue-400" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
                <li className="flex items-start text-gray-400">
                  <Clock className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-blue-400" />
                  <span>{CONTACT_INFO.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`${
              isMobile
                ? "text-center space-y-4"
                : "flex justify-between items-center"
            }`}
          >
            <div className="text-gray-400 text-sm">
              &copy; 2025 EliteIELTS. All rights reserved.
            </div>
            <div
              className={`flex ${
                isMobile ? "justify-center space-x-6" : "space-x-6"
              } text-sm`}
            >
              <button
                onClick={() => handleLinkClick("#privacy", "Privacy Policy")}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleLinkClick("#terms", "Terms of Service")}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </button>
              <button
                onClick={() => handleLinkClick("#cookies", "Cookie Policy")}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
