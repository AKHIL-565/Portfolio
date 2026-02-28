import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail, MdLocationOn, MdKeyboardArrowUp, MdPhone } from 'react-icons/md';
import './Footer.css';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const checkScrollTop = () => {
            if (!showScroll && window.pageYOffset > 400) {
                setShowScroll(true);
            } else if (showScroll && window.pageYOffset <= 400) {
                setShowScroll(false);
            }
        };

        window.addEventListener('scroll', checkScrollTop);
        return () => window.removeEventListener('scroll', checkScrollTop);
    }, [showScroll]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <footer className="footer">
                {/* Subtle background glow */}
                <div className="footer-glow" />

                <motion.div
                    className="footer-container"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: false }}
                >
                    <div className="footer-brand">
                        <h2 className="footer-logo">AKHIL A</h2>
                        <p className="footer-bio">
                            MERN Stack Developer building scalable and modern web applications with clean architecture and seamless user experiences.
                        </p>
                        <div className="footer-socials">
                            <a
                                href="https://github.com/AKHIL-565"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social-btn"
                                aria-label="GitHub"
                            >
                                <FaGithub />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/akhil-a-1a490b343"
                                target="_blank"
                                rel="noreferrer"
                                className="footer-social-btn"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h3 className="footer-col-title">Quick Links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h3 className="footer-col-title">Get In Touch</h3>
                        <div className="footer-contact-item">
                            <span className="footer-contact-label">
                                <MdEmail style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                                Email:
                            </span>
                            <span><a href="mailto:akhil.a.dev21@gmail.com">akhil.a.dev21@gmail.com</a></span>
                        </div>
                        <div className="footer-contact-item">
                            <span className="footer-contact-label">
                                <MdPhone style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                                Phone:
                            </span>
                            <span><a href="tel:+919544818520">+91 9544818520</a></span>
                        </div>
                        <div className="footer-contact-item">
                            <span className="footer-contact-label">
                                <MdLocationOn style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                                Location:
                            </span>
                            <span>Kerala, India</span>
                        </div>
                    </div>
                </motion.div>

                {/* Back to Top button integrated into the footer's bottom row */}
                <div className="footer-bottom-row">
                    <button className="footer-back-top-btn" onClick={scrollToTop}>
                        Back to Top ↑
                    </button>
                </div>
            </footer>
        </>
    );
};

export default Footer;

