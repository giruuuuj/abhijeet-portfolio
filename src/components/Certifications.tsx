import React from 'react';
import { motion } from 'framer-motion';
import { AcademicCapIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: 'IBM Certified Cloud Practitioner',
      issuer: 'IBM',
      date: '2024',
      description: 'Cloud computing fundamentals and best practices',
      icon: '🏢',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Infosys Springboard Certification',
      issuer: 'Infosys',
      date: '2025',
      description: 'Full-stack development and industry practices',
      icon: '🎯',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Java Programming Certificate',
      issuer: 'Oracle',
      date: '2023',
      description: 'Core Java and advanced programming concepts',
      icon: '☕',
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Web Development Bootcamp',
      issuer: 'Udemy',
      date: '2023',
      description: 'Modern web development with React and Node.js',
      icon: '🌐',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const achievements = [
    'Selected for Infosys Springboard Internship 6.0',
    'Top performer in technical screening',
    'Multiple hackathon participations',
    'Open source contributor',
    'Technical blog writer',
    'Peer mentor in programming communities'
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-cyan-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Professional certifications and achievements that validate my technical expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 card-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <span className="text-2xl">{cert.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-navy mb-1">{cert.title}</h3>
                  <p className="text-cyan-600 font-semibold mb-1">{cert.issuer}</p>
                  <p className="text-gray-500 text-sm mb-2">{cert.date}</p>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-navy to-charcoal rounded-2xl p-8 text-white">
            <div className="flex items-center mb-6">
              <AcademicCapIcon className="w-8 h-8 text-cyan-400 mr-3" />
              <h3 className="text-2xl font-bold">Key Achievements</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                >
                  <CheckCircleIcon className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-gray-300">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Learning Journey */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-navy mb-4">Continuous Learning Journey</h3>
            <p className="text-gray-600 max-w-3xl mx-auto mb-6">
              I believe in continuous learning and staying updated with the latest technologies. 
              My certifications and achievements reflect my commitment to excellence and my passion 
              for acquiring new skills that contribute to building better software solutions.
            </p>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500">10+</div>
                <div className="text-gray-600 text-sm">Certifications</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500">50+</div>
                <div className="text-gray-600 text-sm">Courses Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-500">1000+</div>
                <div className="text-gray-600 text-sm">Learning Hours</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
