import { motion } from 'framer-motion';
import { 
  CodeBracketIcon, 
  EyeIcon, 
  ArrowTopRightOnSquareIcon,
  ServerIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  ChartBarIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const Projects: React.FC = () => {

  const projects = [
    {
      id: 1,
      title: 'AI Email Assistant',
      tagline: 'Full-Stack AI-Powered Email Productivity Tool',
      description: 'A comprehensive application to draft, summarize, and automate email replies using AI. This tool revolutionizes email communication by leveraging advanced natural language processing to enhance productivity and streamline workflow.',
      image: '/api/placeholder/600/400',
      techStack: ['Spring Boot', 'React', 'Tailwind', 'Gemini API', 'REST API', 'Chrome Extension'],
      features: [
        {
          icon: ServerIcon,
          title: 'Secured RESTful APIs',
          description: 'Robust Spring Boot backend for email operations with enterprise-grade security'
        },
        {
          icon: SparklesIcon,
          title: 'AI Integration',
          description: 'Google Gemini AI for NLP tasks including tone adjustment and summarization'
        },
        {
          icon: CodeBracketIcon,
          title: 'Modern Frontend',
          description: 'Responsive React frontend with Tailwind CSS for optimal user experience'
        },
        {
          icon: ArrowTopRightOnSquareIcon,
          title: 'Browser Integration',
          description: 'Chrome Extension for direct Gmail and Outlook integration'
        }
      ],
      impact: 'Reduced estimated email response time by 40%',
      githubUrl: 'https://github.com/abhijeetkale/ai-email-assistant',
      liveUrl: 'https://ai-email-assistant-demo.vercel.app',
      color: 'from-purple-500 to-purple-600',
      category: 'AI & Machine Learning'
    },
    {
      id: 2,
      title: 'SmartShelfX – AI-Based Inventory System',
      tagline: 'Enterprise Inventory Forecast & Auto-Restock Platform',
      description: 'A full-stack, product-grade application for intelligent inventory management. This enterprise solution combines modern web technologies with AI-powered analytics to optimize inventory levels and automate restocking processes.',
      image: '/api/placeholder/600/400',
      techStack: ['Spring Boot', 'React', 'REST APIs', 'JWT', 'MySQL', 'Docker', 'Spring Security'],
      features: [
        {
          icon: ShieldCheckIcon,
          title: 'Microservices Architecture',
          description: 'Secure JWT-based authentication with Role-Based Access Control (Admin, Manager, Vendor)'
        },
        {
          icon: ServerIcon,
          title: 'Scalable APIs',
          description: 'RESTful APIs for catalog management, transactions, and automated restocking workflows'
        },
        {
          icon: ChartBarIcon,
          title: 'Real-time Analytics',
          description: 'React dashboard with live analytics, alerts, and automated purchase order generation'
        },
        {
          icon: CpuChipIcon,
          title: 'AI-Ready Module',
          description: 'Designed architecture for demand prediction to prevent stockouts and overstocking'
        }
      ],
      impact: 'Streamlined inventory management with 60% reduction in manual intervention',
      githubUrl: 'https://github.com/abhijeetkale/smartshelfx',
      liveUrl: null,
      color: 'from-green-500 to-green-600',
      category: 'Enterprise Software'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-cyan-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Showcase of my technical expertise through real-world applications and innovative solutions
          </p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="max-w-6xl mx-auto"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className={`bg-white rounded-3xl shadow-xl overflow-hidden card-hover ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex flex-col md:flex`}>
                {/* Project Image/Visual */}
                <div className="md:w-1/2 relative">
                  <div className={`h-64 md:h-full bg-gradient-to-br ${project.color} p-8 flex items-center justify-center`}>
                    <div className="text-center text-white">
                      <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                        <CodeBracketIcon className="w-12 h-12" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-white/80">{project.category}</p>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="md:w-1/2 p-8 md:p-12">
                  <div className="mb-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${project.color} text-white mb-4`}>
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-bold text-navy mb-3">{project.title}</h3>
                    <p className="text-lg text-cyan-600 font-semibold mb-4">{project.tagline}</p>
                    <p className="text-gray-600 leading-relaxed">{project.description}</p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-navy mb-3">Tech Stack:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          className="skill-badge px-3 py-1 rounded-lg text-sm font-medium text-navy bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: techIndex * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-navy mb-3">Key Features:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {project.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-start space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                        >
                          <div className={`w-10 h-10 bg-gradient-to-r ${project.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <feature.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h5 className="font-medium text-navy text-sm">{feature.title}</h5>
                            <p className="text-gray-600 text-xs">{feature.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="mb-6 p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg border border-cyan-200">
                    <p className="text-sm font-medium text-navy">
                      <span className="text-cyan-600 font-bold">Impact:</span> {project.impact}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4">
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <CodeBracketIcon className="w-5 h-5" />
                      <span>View Code</span>
                    </motion.a>
                    
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary px-6 py-3 rounded-lg font-medium flex items-center space-x-2 border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <EyeIcon className="w-5 h-5" />
                        <span>Live Demo</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Statistics */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-navy to-charcoal rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-8 text-center">Project Highlights</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">2+</div>
                <div className="text-gray-300">Major Projects</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">10+</div>
                <div className="text-gray-300">Technologies Used</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">40%</div>
                <div className="text-gray-300">Time Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
                <div className="text-gray-300">Clean Code</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
