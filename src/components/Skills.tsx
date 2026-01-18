import React from 'react';
import { motion } from 'framer-motion';
import { 
  CodeBracketIcon, 
  CogIcon, 
  ServerIcon, 
  CpuChipIcon,
  BeakerIcon,
  CloudIcon
} from '@heroicons/react/24/outline';

const Skills: React.FC = () => {
  const skillsData = [
    {
      title: 'Programming Languages',
      icon: CodeBracketIcon,
      skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Frameworks & Concepts',
      icon: CogIcon,
      skills: ['Spring Boot', 'REST APIs', 'Microservices', 'JWT', 'Spring Security', 'Design Patterns', 'OOAD'],
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'DevOps & Tools',
      icon: CloudIcon,
      skills: ['Docker', 'Git', 'GitHub', 'Linux', 'CI/CD', 'Maven', 'Postman'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Databases',
      icon: ServerIcon,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Oracle'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Core CS',
      icon: CpuChipIcon,
      skills: ['DSA', 'Complexity Analysis', 'Problem Solving', 'System Design', 'Algorithms'],
      color: 'from-red-500 to-red-600'
    },
    {
      title: 'AI & ML',
      icon: BeakerIcon,
      skills: ['Machine Learning', 'NLP', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
      color: 'from-cyan-500 to-cyan-600'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-cyan-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            A comprehensive skill set spanning backend development, databases, DevOps, and emerging AI technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="bg-white rounded-2xl shadow-lg p-6 card-hover border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-navy">{category.title}</h3>
              </div>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className="skill-badge px-3 py-1 rounded-lg text-sm font-medium text-navy bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.3, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05 
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 5px 15px rgba(6, 182, 212, 0.2)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-gradient-to-r from-navy to-charcoal rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-8 text-center">Technical Proficiency</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 text-cyan-400">Backend Development</h4>
                <div className="space-y-3">
                  {['Java & Spring Boot', 'RESTful APIs', 'Microservices Architecture', 'Authentication & Security'].map((item, index) => (
                    <motion.div
                      key={item}
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-cyan-400">Development Practices</h4>
                <div className="space-y-3">
                  {['Clean Code Principles', 'Version Control (Git)', 'Agile Methodology', 'Test-Driven Development'].map((item, index) => (
                    <motion.div
                      key={item}
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
