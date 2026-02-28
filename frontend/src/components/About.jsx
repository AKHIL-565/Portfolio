import React from 'react';
import './Main.css';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="about-section reveal" id="about">
      <div className="about-glow"></div>
      <motion.div
        className="about-content"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <motion.h2 className="about-title" variants={itemVariants}>About Me</motion.h2>
        <motion.div className="about-divider" variants={itemVariants} />

        <motion.p className="about-intro" variants={itemVariants}>
          Hi, I'm AKHIL — a passionate{' '}
          <span className="about-keyword">MERN Stack Developer</span>.
        </motion.p>

        <motion.p className="about-text" variants={itemVariants}>
          I build modern, scalable, and responsive{' '}
          <span className="about-keyword">full-stack web applications</span> using{' '}
          <span className="about-keyword">MongoDB</span>,{' '}
          <span className="about-keyword">Express.js</span>,{' '}
          <span className="about-keyword">React.js</span>, and{' '}
          <span className="about-keyword">Node.js</span>.
        </motion.p>

        <motion.p className="about-text about-text--spaced" variants={itemVariants}>
          During my internship experience, I worked on real-world applications by
          developing <span className="about-keyword">RESTful APIs</span>, implementing
          secure authentication systems, and delivering production-ready{' '}
          <span className="about-keyword">scalable solutions</span>.
        </motion.p>

        <motion.p className="about-text about-text--spaced" variants={itemVariants}>
          I enjoy solving complex problems and transforming ideas into efficient,
          user-friendly digital products with clean architecture and maintainable code.
        </motion.p>
      </motion.div>
    </section>
  );
}

export default About
