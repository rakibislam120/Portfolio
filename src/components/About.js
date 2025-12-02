import React from 'react';
import { User, Target, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Learn more about who I am, what I do, and what I'm passionate about
          </p>
        </div>
        
        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Personal Introduction */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Get to know me!
            </h3>
            <p className="text-gray-600 mb-4">
              I'm a passionate Full Stack Developer with 5+ years of experience 
              creating digital products that make a difference. I specialize in 
              React, Node.js, and modern web technologies.
            </p>
            <p className="text-gray-600 mb-4">
              My journey in web development started with a curiosity about how 
              websites work, and it has evolved into a career where I get to 
              solve complex problems and create beautiful, functional applications.
            </p>
            <p className="text-gray-600">
              When I'm not coding, you can find me hiking, reading tech blogs, 
              or experimenting with new frameworks and libraries.
            </p>
          </div>
          
          {/* Right Column - Feature Cards */}
          <div className="space-y-6">
            
            {/* Background Card */}
            <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <User className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Background</h4>
                <p className="text-gray-600">
                  Computer Science graduate with experience in both startups and 
                  large tech companies. Always learning and adapting to new technologies.
                </p>
              </div>
            </div>
            
            {/* Mission Card */}
            <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <Target className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Mission</h4>
                <p className="text-gray-600">
                  To create web applications that are not only beautiful but also 
                  accessible, performant, and deliver exceptional user experiences.
                </p>
              </div>
            </div>
            
            {/* Achievements Card */}
            <div className="flex items-start space-x-4 p-6 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <Award className="text-primary" size={24} />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Achievements</h4>
                <p className="text-gray-600">
                  Built applications serving 100k+ users, contributed to open-source 
                  projects, and mentored junior developers.
                </p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;