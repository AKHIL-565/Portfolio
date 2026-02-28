import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import './Projects.css';
import { motion } from 'framer-motion';
import lmsImg from '../assets/LMS.png';
import eventImg from '../assets/Event.png';
import doctorImg from '../assets/Doctor.png';

const Projects = () => {
    const projectList = [
        {
            title: 'LMS Platform',
            description: 'A scalable Learning Management System (LMS) where instructors create and manage courses while students enroll, track progress, and access video lessons. Features admin/instructor dashboards, JWT authentication, progress tracking, and REST APIs for course and user management — optimized for desktop and mobile.',
            gradient: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
            icon: '🎓',
            image: lmsImg,
            github: 'https://github.com/AKHIL-565',
            highlights: [
                'Developed using industry-standard MERN stack architecture',
                'Fully responsive and production-ready application',
            ],
            tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'JWT', 'Tailwind CSS']
        },
        {
            title: 'Event Ticket Booking System',
            description: 'A multi-event ticket booking platform where users browse events, select seats, and securely book tickets online. Includes real-time seat availability, Razorpay payment integration, role-based event management, ticket generation, and a scalable MERN backend built to handle large user traffic.',
            image: eventImg,
            github: 'https://github.com/AKHIL-565',
            highlights: [
                'Integrated Razorpay for secure online payment processing',
                'Role-based access for users, organizers, and admin panel',
            ],
            tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Tailwind CSS']
        },
        {
            title: 'Doctor Appointment Booking System',
            description: 'A healthcare appointment system enabling patients to book doctor consultations online while doctors manage schedules efficiently. Supports secure login, time-slot management, booking status tracking, and admin controls for monitoring doctors, patients, and appointment records — built on MERN stack.',
            image: doctorImg,
            github: 'https://github.com/AKHIL-565',
            highlights: [
                'Secure JWT-based authentication for patients and doctors',
                'Admin dashboard for complete appointment and user management',
            ],
            tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS']
        }
    ];

    // Per-technology color map
    const techColors = {
        'React.js': { text: '#61dafb', bg: 'rgba(97,218,251,0.08)', border: 'rgba(97,218,251,0.3)' },
        'Node.js': { text: '#6ccb5f', bg: 'rgba(108,203,95,0.08)', border: 'rgba(108,203,95,0.3)' },
        'Express.js': { text: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.3)' },
        'MongoDB': { text: '#2dd4bf', bg: 'rgba(45,212,191,0.08)', border: 'rgba(45,212,191,0.3)' },
        'REST API': { text: '#fb923c', bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.3)' },
        'JWT': { text: '#f472b6', bg: 'rgba(244,114,182,0.08)', border: 'rgba(244,114,182,0.3)' },
        'Tailwind CSS': { text: '#38bdf8', bg: 'rgba(56,189,248,0.08)', border: 'rgba(56,189,248,0.3)' },
        'Razorpay': { text: '#facc15', bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.3)' },
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">

                <motion.div
                    className="projects-header"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false }}
                >
                    <h2 className="projects-heading">
                        Featured <span className="projects-heading-accent">Projects</span>
                    </h2>
                    <div className="projects-heading-line" />
                    <p className="projects-subtitle">
                        A curated collection of full stack projects demonstrating my expertise in building
                        modern, scalable web applications — from intuitive frontends to robust backend systems.
                    </p>
                </motion.div>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1 }}
                >
                    {projectList.map((project, index) => (
                        <motion.div
                            className="project-card"
                            key={index}
                            variants={cardVariants}
                        >

                            {/* Thumbnail: show image if available, else gradient fallback */}
                            <div
                                className="project-thumbnail"
                                style={!project.image ? { background: project.gradient } : {}}
                            >
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                ) : (
                                    <span className="project-thumbnail-icon">{project.icon}</span>
                                )}
                            </div>

                            {/* Content */}
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                {/* Highlight points — only for LMS */}
                                {project.highlights && project.highlights.length > 0 && (
                                    <ul className="project-highlights">
                                        {project.highlights.map((point, i) => (
                                            <li key={i}>
                                                <FaCheckCircle className="highlight-icon" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {/* Tech Stack */}
                                <div className="project-tags">
                                    <p className="tech-stack-label">Tech Stack</p>
                                    <div className="tech-tags-row">
                                        {project.tags.map((tag, i) => {
                                            const c = techColors[tag] || { text: '#a1a1aa', bg: 'rgba(161,161,170,0.08)', border: 'rgba(161,161,170,0.25)' };
                                            return (
                                                <span
                                                    key={i}
                                                    className="project-tag"
                                                    style={{
                                                        color: c.text,
                                                        background: c.bg,
                                                        borderColor: c.border,
                                                        boxShadow: `0 0 8px ${c.border}`,
                                                    }}
                                                >
                                                    {tag}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>


                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
