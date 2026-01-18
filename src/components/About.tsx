import React from 'react';
import { motion } from 'framer-motion';
import { AcademicCapIcon, UserIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

const About: React.FC = () => {
  const coursework = [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Operating Systems',
    'Software Engineering',
    'Web Development',
    'Computer Networks',
    'Artificial Intelligence',
    'Machine Learning'
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-cyan-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Profile Photo & Professional Summary */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 card-hover">
              {/* Profile Photo */}
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-cyan-500 shadow-lg">
                  <img 
                    src="/abhijeetkale.jpg" 
                    alt="Abhijeet Kale" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="flex items-center mb-6">
                <UserIcon className="w-8 h-8 text-cyan-500 mr-3" />
                <h3 className="text-2xl font-bold text-navy">Professional Summary</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                A passionate and driven Computer Science Engineering student with a strong foundation in Java development and Spring Boot framework. Experienced in building full-stack applications with a focus on clean code, microservices architecture, and AI integration.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Currently expanding expertise in developing scalable backend systems and intelligent solutions that bridge the gap between traditional software engineering and cutting-edge AI technologies. Committed to creating impactful products that solve real-world problems.
              </p>
              <p className="text-gray-600 leading-relaxed">
                My drive comes from solving complex backend challenges and building AI-augmented tools that enhance productivity and user experience. I believe in writing maintainable code and following best practices to deliver robust, scalable applications.
              </p>
            </div>
          </motion.div>

          {/* Education & Coursework */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Education */}
            <div className="bg-white rounded-2xl shadow-lg p-8 card-hover mb-8">
              <div className="flex items-center mb-6">
                <AcademicCapIcon className="w-8 h-8 text-cyan-500 mr-3" />
                <h3 className="text-2xl font-bold text-navy">Education</h3>
              </div>
              <div className="border-l-4 border-cyan-500 pl-6">
                <h4 className="text-xl font-semibold text-navy mb-2">
                  Prestige Institute of Engineering Management & Research
                </h4>
                <p className="text-gray-600 mb-1">B.Tech in Computer Science and Engineering</p>
                <p className="text-gray-500 mb-3">2022 – 2026 (Expected)</p>
                <p className="text-gray-600 text-sm">Indore, India</p>
              </div>
            </div>

            {/* Coursework */}
            <div className="bg-white rounded-2xl shadow-lg p-8 card-hover">
              <div className="flex items-center mb-6">
                <CodeBracketIcon className="w-8 h-8 text-cyan-500 mr-3" />
                <h3 className="text-2xl font-bold text-navy">Relevant Coursework</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course, index) => (
                  <motion.span
                    key={index}
                    className="skill-badge px-4 py-2 rounded-full text-sm font-medium text-navy"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Highlights */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-navy to-charcoal rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6 text-center">Key Highlights</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CodeBracketIcon className="w-8 h-8" />
                </div>
                <h4 className="font-semibold mb-2">Clean Code Advocate</h4>
                <p className="text-gray-300 text-sm">Writing maintainable and scalable code following industry best practices</p>
              </motion.div>
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserIcon className="w-8 h-8" />
                </div>
                <h4 className="font-semibold mb-2">Problem Solver</h4>
                <p className="text-gray-300 text-sm">Passionate about tackling complex backend challenges and system design</p>
              </motion.div>
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AcademicCapIcon className="w-8 h-8" />
                </div>
                <h4 className="font-semibold mb-2">Continuous Learner</h4>
                <p className="text-gray-300 text-sm">Always exploring new technologies and AI integration possibilities</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
