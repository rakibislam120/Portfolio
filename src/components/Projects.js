import React, { useState } from 'react';
import { ExternalLink, Github, Eye, ChevronRight, Star, GitFork, Layers, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online store with cart functionality, payment integration, inventory management, and admin dashboard. Built with modern technologies for optimal performance.",
      tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux", "Tailwind"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
      github: "https://github.com",
      live: "https://example.com",
      category: "fullstack",
      stars: 245,
      forks: 89,
      featured: true
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates, team features, drag & drop interface, and progress tracking. Perfect for remote teams.",
      tags: ["React", "Firebase", "Tailwind", "Framer Motion", "DnD", "Realtime"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
      github: "https://github.com",
      live: "https://example.com",
      category: "frontend",
      stars: 189,
      forks: 42,
      featured: true
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather application with 7-day forecasts, interactive maps, location-based services, and PWA capabilities for offline use.",
      tags: ["JavaScript", "API", "Chart.js", "CSS3", "PWA", "Geolocation"],
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
      github: "https://github.com",
      live: "https://example.com",
      category: "frontend",
      stars: 156,
      forks: 34
    },
    {
      title: "Fitness Tracker",
      description: "Mobile-first fitness application with workout plans, progress tracking, nutrition logging, and social features. Built with React Native for cross-platform compatibility.",
      tags: ["React Native", "GraphQL", "Express", "MySQL", "HealthKit", "JWT"],
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
      github: "https://github.com",
      live: "https://example.com",
      category: "mobile",
      stars: 312,
      forks: 102,
      featured: true
    },
    {
      title: "AI Content Generator",
      description: "Advanced AI-powered content generation platform with multiple templates, tone customization, and SEO optimization features.",
      tags: ["Next.js", "OpenAI API", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
      github: "https://github.com",
      live: "https://example.com",
      category: "fullstack",
      stars: 421,
      forks: 156
    },
    {
      title: "Real Estate Platform",
      description: "Modern real estate platform with property listings, virtual tours, mortgage calculator, and agent management system.",
      tags: ["React", "Django", "PostgreSQL", "Mapbox", "Stripe", "Docker"],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500&q=80",
      github: "https://github.com",
      live: "https://example.com",
      category: "fullstack",
      stars: 278,
      forks: 67
    },
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'mobile', label: 'Mobile' },
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return project.featured;
    return project.category === activeFilter;
  });

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark-900 dark:to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 mb-6 animate-pulse">
            <Layers className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10">
            A showcase of my recent work and technical capabilities. Each project represents unique challenges and innovative solutions.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="text-center px-6 py-4">
              <div className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                {projects.length}+
              </div>
              <div className="text-gray-600 dark:text-gray-400">Projects</div>
            </div>
            <div className="text-center px-6 py-4">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                1.5K+
              </div>
              <div className="text-gray-600 dark:text-gray-400">GitHub Stars</div>
            </div>
            <div className="text-center px-6 py-4">
              <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                98%
              </div>
              <div className="text-gray-600 dark:text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`group relative px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeFilter === filter.id
                  ? 'text-white'
                  : 'text-gray-700 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'
              }`}
            >
              <span className="relative z-10 flex items-center">
                {filter.label}
                {activeFilter === filter.id && (
                  <ArrowUpRight className="ml-2 w-4 h-4" />
                )}
              </span>
              {activeFilter === filter.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full shadow-lg shadow-primary-500/30"></div>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={index} 
              className="group bg-white dark:bg-dark-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold rounded-full">
                      Featured
                    </span>
                  </div>
                )}
                
                {/* GitHub Stats */}
                <div className="absolute top-4 right-4 flex items-center space-x-3">
                  <div className="flex items-center px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full">
                    <Star className="w-3 h-3 text-yellow-400 mr-1" />
                    <span className="text-white text-xs font-medium">{project.stars}</span>
                  </div>
                  <div className="flex items-center px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full">
                    <GitFork className="w-3 h-3 text-gray-300 mr-1" />
                    <span className="text-white text-xs font-medium">{project.forks}</span>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-semibold rounded-full">
                    {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-dark-700 dark:to-dark-600 text-gray-800 dark:text-gray-300 rounded-full text-xs font-medium hover:scale-105 transition-transform duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-dark-700">
                  <div className="flex space-x-4">
                    <a 
                      href={project.github} 
                      className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group/link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5 mr-2" />
                      <span className="text-sm font-medium">Code</span>
                    </a>
                    <a 
                      href={project.live} 
                      className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors group/link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      <span className="text-sm font-medium">Live Demo</span>
                    </a>
                  </div>
                  <button className="flex items-center text-primary-600 dark:text-primary-400 font-semibold group/btn">
                    <span className="mr-2">View Details</span>
                    <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <a 
            href="https://github.com" 
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-primary-500/30 transition-all duration-300 transform hover:-translate-y-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-5 h-5 mr-3" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4 ml-3 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        {/* Call to Action */}
        <div className="mt-20 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Have a Project in Mind?
            </h3>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Let's collaborate to bring your ideas to life with cutting-edge technology and innovative solutions.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              <Eye className="w-5 h-5 mr-2" />
              Let's Discuss Your Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;