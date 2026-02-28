import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';
import { motion, AnimatePresence } from 'framer-motion';
import { MdEmail, MdLocationOn, MdPhone, MdCheckCircle } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [messageSent, setMessageSent] = useState(false);
    const [error, setError] = useState(null); // Changed to null to store error message

    useEffect(() => {
        emailjs.init('bWFuxtQnpypKuiW9g');
    }, []);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        setError(false);

        const formData = new FormData(form.current);
        const templateParams = {
            from_name: formData.get('from_name'),
            from_email: formData.get('from_email'),
            to_name: formData.get('to_name'),
            message: formData.get('message'),
        };

        // Log for debugging
        console.log('Sending email with params:', templateParams);

        // Explicitly passing public key in send call for maximum reliability
        emailjs.send('service_1cfhyjm', 'template_34sk2dk', templateParams, 'bWFuxtQnpypKuiW9g')
            .then((result) => {
                console.log('SUCCESS!', result.status, result.text);
                setMessageSent(true);
                setIsSending(false);
                form.current.reset();
                setTimeout(() => setMessageSent(false), 5000);
            }, (err) => {
                console.error('FAILED...', err);
                // Handle different error formats
                const errorMsg = err?.text || err?.message || 'Connection reset by browser. Check ad-blocker/firewall.';
                setError(errorMsg);
                setIsSending(false);
                setTimeout(() => setError(null), 8000);
            });
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-glow"></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false }}
                className="contact-container"
            >
                <div className="contact-header">
                    <h2 className="contact-title">Get In Touch</h2>
                    <p className="contact-subtitle">Have a project idea, collaboration opportunity, or job opening? Feel free to reach out — I'd love to connect and discuss how we can work together.</p>
                </div>

                <div className="contact-content">
                    {/* Contact Form on Left */}
                    <motion.form
                        ref={form}
                        onSubmit={sendEmail}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: false }}
                        className="contact-form"
                    >
                        <input type="hidden" name="to_name" value="Akhil" />

                        <div className="form-group">
                            <label htmlFor="from_name">Name</label>
                            <input type="text" id="from_name" name="from_name" placeholder="Your name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="from_email">Email</label>
                            <input type="email" id="from_email" name="from_email" placeholder="your.email@example.com" required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" name="message" placeholder="Tell me about your project, idea, or how I can help you..." rows="5" required></textarea>
                        </div>

                        <button type="submit" className="contact-submit-btn" disabled={isSending}>
                            {isSending ? 'Sending...' : 'Send Message'}
                        </button>

                        {error && (
                            <p className="error-message">
                                {error === true ? 'Oops! Something went wrong. Please try again.' : `Error: ${error}`}
                                <br />
                                <small style={{ fontSize: '0.8em', opacity: 0.8 }}>
                                    (Commonly caused by ad-blockers like uBlock Origin or Brave)
                                </small>
                            </p>
                        )}
                    </motion.form>

                    {/* Contact Info on Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: false }}
                        className="contact-info"
                    >
                        <div className="info-intro">
                            <h3>Let's Connect</h3>
                            <p>I'm always excited to work on new projects and collaborate with amazing people. Whether you have a specific project in mind or just want to explore possibilities, I'd love to hear from you.</p>
                        </div>

                        <div className="info-cards">
                            <div className="info-card">
                                <div className="card-icon card-icon-email">
                                    <MdEmail size={24} />
                                </div>
                                <div className="card-details">
                                    <span>Email</span>
                                    <p><a href="mailto:akhil.a.dev21@gmail.com">akhil.a.dev21@gmail.com</a></p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="card-icon card-icon-phone">
                                    <MdPhone size={24} />
                                </div>
                                <div className="card-details">
                                    <span>Phone</span>
                                    <p><a href="tel:+919544818520">+91 9544818520</a></p>
                                </div>
                            </div>

                            <div className="info-card">
                                <div className="card-icon card-icon-location">
                                    <MdLocationOn size={24} />
                                </div>
                                <div className="card-details">
                                    <span>Location</span>
                                    <p>Kerala, India</p>
                                </div>
                            </div>
                        </div>


                    </motion.div>
                </div>
            </motion.div>

            {/* Success Toast */}
            <AnimatePresence>
                {messageSent && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, x: '-50%' }}
                        animate={{ opacity: 1, y: 0, x: '-50%' }}
                        exit={{ opacity: 0, y: 20, x: '-50%', transition: { duration: 0.3 } }}
                        className="success-toast"
                    >
                        <div className="toast-content">
                            <MdCheckCircle className="toast-icon" />
                            <span>Message sent successfully!</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Contact;

