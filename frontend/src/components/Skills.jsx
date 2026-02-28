import React from "react";
import "./Skills.css";
import {
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiTailwindcss,
    SiReact,
    SiRedux,
    SiBootstrap,
    SiMui,
    SiSass,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiMongoose,
    SiGit,
    SiGithub,
    SiPostman,
    SiVite,
} from "react-icons/si";

const row1 = [
    { name: "HTML 5", Icon: SiHtml5, color: "#e34f26" },
    { name: "CSS 3", Icon: SiCss3, color: "#1572b6" },
    { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
    { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
    { name: "React JS", Icon: SiReact, color: "#61dafb" },
    { name: "Redux", Icon: SiRedux, color: "#764abc" },
    { name: "Bootstrap", Icon: SiBootstrap, color: "#7952b3" },
    { name: "Material UI", Icon: SiMui, color: "#007fff" },
    { name: "Sass", Icon: SiSass, color: "#cc6699" },
    { name: "Node JS", Icon: SiNodedotjs, color: "#339933" },
];

const row2 = [
    { name: "Express JS", Icon: SiExpress, color: "#cccccc" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
    { name: "Mongoose", Icon: SiMongoose, color: "#880000" },
    { name: "Git", Icon: SiGit, color: "#f05032" },
    { name: "GitHub", Icon: SiGithub, color: "#ffffff" },
    { name: "Postman", Icon: SiPostman, color: "#ff6c37" },
    { name: "Vite", Icon: SiVite, color: "#646cff" },
];

import { motion } from "framer-motion";

const Skills = () => {
    // Parent container variant for a smooth, sequential flow
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.06, // Perfectly balanced speed
                delayChildren: 0.1
            }
        }
    };

    // Card variant - soft scale-in with a hint of bounce
    const itemVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
            y: 10
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 80,
                damping: 15,
                mass: 1
            }
        }
    };

    return (
        <section className="skills-section" id="skills">
            <motion.div
                initial={{ opacity: 0, y: -15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false }}
            >
                <h2 className="skills-title">
                    <span>Skills</span>
                </h2>
            </motion.div>

            <motion.div
                className="skills-content-wrapper"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.1 }}
            >
                <div className="skills-row">
                    {row1.map(({ name, Icon, color }, i) => (
                        <motion.div className="skill-icon-card" key={i} variants={itemVariants}>
                            <div className="skill-icon-wrapper">
                                <Icon style={{ color }} className="skill-svg-icon" />
                            </div>
                            <p className="skill-name">{name}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="skills-row">
                    {row2.map(({ name, Icon, color }, i) => (
                        <motion.div className="skill-icon-card" key={i} variants={itemVariants}>
                            <div className="skill-icon-wrapper">
                                <Icon style={{ color }} className="skill-svg-icon" />
                            </div>
                            <p className="skill-name">{name}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;