import React, { useState } from 'react';
import { Code, Cloud, Smartphone, Server, Cpu } from 'lucide-react';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('frontend');

  const skillsData = {
    frontend: {
      icon: <Code className="w-8 h-8" />,
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces",
      items: [
        { name: "React", percentage: 95, gradient: "from-blue-500 to-cyan-500" },
        { name: "TypeScript", percentage: 90, gradient: "from-blue-600 to-blue-800" },
        { name: "Next.js", percentage: 88, gradient: "from-gray-800 to-gray-900" },
        { name: "Tailwind CSS", percentage: 96, gradient: "from-teal-400 to-cyan-500" },
        { name: "Vue.js", percentage: 80, gradient: "from-green-500 to-emerald-600" },
      ]
    },
    backend: {
      icon: <Server className="w-8 h-8" />,
      title: "Backend Development",
      description: "Developing robust server-side applications and APIs",
      items: [
        { name: "Node.js", percentage: 92, gradient: "from-green-500 to-emerald-600" },
        { name: "Python", percentage: 85, gradient: "from-blue-500 to-indigo-600" },
        { name: "PostgreSQL", percentage: 88, gradient: "from-blue-400 to-blue-600" },
        { name: "MongoDB", percentage: 82, gradient: "from-green-400 to-green-600" },
        { name: "Redis", percentage: 78, gradient: "from-red-500 to-red-700" },
      ]
    },
    mobile: {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "Creating cross-platform mobile applications",
      items: [
        { name: "React Native", percentage: 85, gradient: "from-blue-400 to-blue-600" },
        { name: "Flutter", percentage: 75, gradient: "from-blue-500 to-cyan-400" },
        { name: "iOS Swift", percentage: 70, gradient: "from-orange-500 to-pink-500" },
      ]
    },
    devops: {
      icon: <Cloud className="w-8 h-8" />,
      title: "DevOps & Tools",
      description: "Implementing CI/CD pipelines and infrastructure",
      items: [
        { name: "Docker", percentage: 85, gradient: "from-blue-500 to-cyan-500" },
        { name: "AWS", percentage: 80, gradient: "from-orange-500 to-yellow-500" },
        { name: "Git", percentage: 95, gradient: "from-orange-600 to-red-600" },
        { name: "CI/CD", percentage: 82, gradient: "from-purple-500 to-pink-500" },
      ]
    }
  };

  const relatedTechnologies = [
    "React Hooks", "Redux Toolkit", "Next.js 14", "GraphQL", "REST APIs",
    "Webpack", "Vite", "Jest", "Cypress", "Storybook", "Figma", "Adobe XD"
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark-900 dark:to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 mb-6 animate-pulse">
            <Cpu className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Technical <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Mastering modern technologies to build scalable and efficient solutions
          </p>
        </div>

        {/* Category Selection Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.entries(skillsData).map(([key, category]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedCategory === key
                  ? 'text-white'
                  : 'text-gray-700 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'
              }`}
            >
              <span className="relative z-10 flex items-center">
                <span className={`mr-3 ${selectedCategory === key ? 'text-white' : 'text-primary-500'}`}>
                  {category.icon}
                </span>
                {category.title}
              </span>
              {selectedCategory === key && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl shadow-lg shadow-primary-500/30"></div>
              )}
            </button>
          ))}
        </div>

        {/* Skills Display Card */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-2xl p-8 md:p-12 animate-fade-in">
          
          {/* Category Header */}
          <div className="flex items-center mb-8">
            <div className={`p-3 rounded-xl bg-gradient-to-r ${skillsData[selectedCategory].items[0].gradient} mr-4`}>
              {skillsData[selectedCategory].icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {skillsData[selectedCategory].title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {skillsData[selectedCategory].description}
              </p>
            </div>
          </div>

          {/* Skills Progress Bars */}
          <div className="space-y-6">
            {skillsData[selectedCategory].items.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    {skill.name}
                  </span>
                  <span className="text-primary-600 dark:text-primary-400 font-bold text-xl">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="relative h-3 bg-gray-200 dark:bg-dark-700 rounded-full overflow-hidden">
                  <div 
                    className={`absolute h-full bg-gradient-to-r ${skill.gradient} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.percentage}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent animate-gradient"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Related Technologies Section */}
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-dark-700">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Related Technologies</h4>
            <div className="flex flex-wrap gap-3">
              {relatedTechnologies.map((technology, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-dark-700 dark:to-dark-600 text-gray-800 dark:text-gray-300 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;