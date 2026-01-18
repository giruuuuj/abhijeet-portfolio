import React from 'react';
import { motion } from 'framer-motion';
import { BriefcaseIcon, AcademicCapIcon, CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Software Development Intern',
      company: 'Infosys Springboard',
      location: 'Virtual Internship 6.0',
      period: 'Nov 2025 – Present',
      type: 'work',
      description: 'Selected for Infosys Springboard Internship 6.0 based on technical screening performance.',
      responsibilities: [
        'Developing real-world applications using Java, Spring Boot, React, and REST APIs',
        'Aligning development practices with industry standards and best practices',
        'Collaborating with cross-functional teams to deliver scalable solutions',
        'Implementing modern software development methodologies and tools'
      ],
      technologies: ['Java', 'Spring Boot', 'React', 'REST APIs', 'Industry Standards'],
      color: 'from-blue-500 to-blue-600'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-cyan-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            My journey in software development, from academic projects to industry internships
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="mb-12"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 card-hover">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className={`w-16 h-16 bg-gradient-to-r ${exp.color} rounded-xl flex items-center justify-center mr-4`}>
                      {exp.type === 'work' ? (
                        <BriefcaseIcon className="w-8 h-8 text-white" />
                      ) : (
                        <AcademicCapIcon className="w-8 h-8 text-white" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-navy">{exp.title}</h3>
                      <p className="text-lg text-cyan-600 font-semibold">{exp.company}</p>
                      <div className="flex items-center text-gray-500 text-sm mt-1">
                        <MapPinIcon className="w-4 h-4 mr-1" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <CalendarIcon className="w-5 h-5 mr-2" />
                    <span className="font-medium">{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <div className="mb-6">
                  <h4 className="font-semibold text-navy mb-3">Key Responsibilities:</h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <motion.li
                        key={respIndex}
                        className="flex items-start"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.1 + respIndex * 0.1 }}
                      >
                        <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600">{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-navy mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        className="skill-badge px-3 py-1 rounded-lg text-sm font-medium text-navy bg-gradient-to-r from-blue-50 to-cyan-50 border border-cyan-200"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.2 + techIndex * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Achievement Highlight */}
          <motion.div
            className="mt-16 bg-gradient-to-r from-navy to-charcoal rounded-2xl p-8 text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Professional Achievement</h3>
              <div className="max-w-2xl mx-auto">
                <p className="text-gray-300 mb-6">
                  Selected among top candidates for the prestigious Infosys Springboard Internship 6.0 program, 
                  demonstrating strong technical capabilities and problem-solving skills in competitive screening process.
                </p>
                <div className="flex justify-center space-x-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">6.0</div>
                    <div className="text-sm text-gray-400">Internship Edition</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">2025</div>
                    <div className="text-sm text-gray-400">Selection Year</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">Virtual</div>
                    <div className="text-sm text-gray-400">Program Mode</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
