import React, { useEffect, useState, useMemo } from 'react';
import { Download, Mail, Github, Linkedin, Twitter, ChevronDown, Sparkles, Zap } from 'lucide-react';
import profileImage from '../images/profile.jpg';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [textPosition, setTextPosition] = useState(0);
  const [activeTextIndex, setActiveTextIndex] = useState(0);
  
  const rotatingTexts = useMemo(() => ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Tech Enthusiast'], []);

  useEffect(() => {
    const handleTextAnimation = () => {
      if (textPosition < rotatingTexts[activeTextIndex].length) {
        const timer = setTimeout(() => {
          setDisplayedText(prev => prev + rotatingTexts[activeTextIndex][textPosition]);
          setTextPosition(textPosition + 1);
        }, 100);
        return timer;
      } else {
        const timer = setTimeout(() => {
          setDisplayedText('');
          setTextPosition(0);
          setActiveTextIndex((activeTextIndex + 1) % rotatingTexts.length);
        }, 2000);
        return timer;
      }
    };

    const timer = handleTextAnimation();
    return () => clearTimeout(timer);
  }, [textPosition, activeTextIndex, rotatingTexts]);

  const handleScrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, url: 'https://github.com', hoverColor: 'hover:text-gray-900 dark:hover:text-white' },
    { icon: Linkedin, url: 'https://linkedin.com', hoverColor: 'hover:text-blue-600' },
    { icon: Twitter, url: 'https://twitter.com', hoverColor: 'hover:text-blue-400' },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-16 md:pt-32 overflow-hidden bg-gradient-to-br from-white via-gray-50 to-primary-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content Section */}
          <div className="text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-blue-100 dark:from-primary-900/30 dark:to-blue-900/30 mb-6">
              <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400 mr-2" />
              <span className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                Available for Freelance
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block text-gray-900 dark:text-white">Hi, I'm</span>
              <span className="block bg-gradient-to-r from-primary-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Rakibul Islam
              </span>
            </h1>
            
            <div className="flex items-center mb-8">
              <Zap className="w-5 h-5 text-yellow-500 mr-2" />
              <div className="text-2xl text-gray-700 dark:text-gray-300 font-mono h-8">
                {displayedText}
                <span className="ml-1 animate-blink">|</span>
              </div>
            </div>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl">
              I create exceptional digital experiences that are fast, accessible, 
              visually appealing, and responsive. Let's transform your ideas into 
              reality with cutting-edge technology.
            </p>
            
            {/* Action Buttons Section */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold text-lg inline-flex items-center justify-center overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/30"
              >
                <span className="relative z-10 flex items-center">
                  <Mail className="mr-3" size={20} />
                  Start Project
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </a>
              
              <a
                href="/resume.pdf"
                className="group px-8 py-4 border-2 border-primary-500 text-primary-600 dark:text-primary-400 rounded-xl font-semibold text-lg inline-flex items-center justify-center hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300"
              >
                <Download className="mr-3" size={20} />
                Download CV
              </a>
            </div>
            
            {/* Social Media Section */}
            <div className="flex items-center space-x-6">
              <span className="text-gray-600 dark:text-gray-400 font-medium">Follow me</span>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className={`w-12 h-12 rounded-full bg-white dark:bg-dark-800 shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.hoverColor} transition-all duration-300 hover:scale-110 hover:shadow-xl`}
                  >
                    <social.icon size={22} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Content Section */}
          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto">
              
              <div className="absolute -top-6 -left-6 bg-white dark:bg-dark-800 rounded-2xl p-4 shadow-2xl z-10">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-cyan-500 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">5+</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Years</p>
                    <p className="font-bold text-gray-900 dark:text-white">Experience</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-dark-800 rounded-2xl p-4 shadow-2xl z-10">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">50+</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Projects</p>
                    <p className="font-bold text-gray-900 dark:text-white">Completed</p>
                  </div>
                </div>
              </div>
              
              <div className="relative bg-white dark:bg-dark-800 rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={profileImage}
                  alt="Rakibul Islam"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator Section */}
        <button
          onClick={handleScrollToAbout}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <div className="w-10 h-16 rounded-full border-2 border-gray-300 dark:border-gray-700 flex items-start justify-center p-2">
            <ChevronDown className="w-6 h-6 text-gray-500 dark:text-gray-400 animate-pulse" />
          </div>
        </button>
      </div>
    </section>
  );
};

export default Hero;