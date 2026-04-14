import React, { useEffect, useRef, useState } from 'react';
import './Main.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaReact, FaNodeJs } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { SiJavascript, SiMongodb } from 'react-icons/si';


const Hero = () => {
  const canvasRef = useRef(null);

  const roles = [
    { text: "SOFTWARE DEVELOPER", class: "hero-role-software" },
    { text: "MERN STACK DEVELOPER", class: "hero-role-mern" }
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    let timer;
    const startLoop = () => {
      timer = setInterval(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 6000);
    };

    const firstSwitchTimer = setTimeout(() => {
      setRoleIndex(1); // Switch to MERN STACK DEVELOPER
      startLoop();
    }, 4500);

    return () => {
      clearTimeout(firstSwitchTimer);
      if (timer) clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    const dpr = window.devicePixelRatio || 1;

    let cssW = 0, cssH = 0;
    let stars = [];
    let mouse = { x: -9999, y: -9999 }; // off-screen by default
    const REPEL_RADIUS = 100;  // distance at which stars begin fleeing
    const REPEL_FORCE = 8;     // push strength
    const EASE_BACK = 0.04;    // how fast stars drift back to origin

    const initStars = (w, h) => {
      stars = Array.from({ length: 50 }, () => {
        const sx = Math.random() * w;
        const sy = Math.random() * h;
        return {
          x: sx, y: sy,
          originX: sx, originY: sy,   // remember home position
          vx: 0, vy: 0,              // velocity for smooth movement
          r: (() => {
            const t = Math.random();
            if (t < 0.5) return Math.random() * 2 + 2;
            if (t < 0.85) return Math.random() * 2 + 4;
            return Math.random() * 2 + 6;
          })(),
          baseOpacity: Math.random() * 0.3 + 0.6,
          speed: Math.random() * 0.0008 + 0.0003,
          phase: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI * 2,
        };
      });
    };

    // Mouse tracking
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    canvas.style.pointerEvents = 'auto';
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    // Draw a 5-pointed star with silvery gradient & soft glow (matches reference)
    const drawStar = (x, y, r, alpha) => {
      // Ensure alpha is within valid range [0, 1]
      const safeAlpha = Math.max(0, Math.min(1, alpha));
      const spikes = 5;
      const step = Math.PI / spikes;

      // Build the star path
      const buildPath = () => {
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const radius = i % 2 === 0 ? r : r * 0.42;
          const currX = x + Math.cos(i * step - Math.PI / 2) * radius;
          const currY = y + Math.sin(i * step - Math.PI / 2) * radius;
          if (i === 0) ctx.moveTo(currX, currY);
          else ctx.lineTo(currX, currY);
        }
        ctx.closePath();
      };

      // Soft outer glow - optimized shadow blur
      ctx.save();
      buildPath();
      ctx.shadowColor = `rgba(200, 190, 255, ${(safeAlpha * 0.45).toFixed(3)})`;
      ctx.shadowBlur = r * 1.5;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fill();
      ctx.restore();

      // Silvery gradient fill
      const grad = ctx.createRadialGradient(x, y - r * 0.25, 0, x, y, r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${safeAlpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(180, 180, 220, ${(safeAlpha * 0.5).toFixed(3)})`);

      buildPath();
      ctx.fillStyle = grad;
      ctx.fill();
    };

    const resize = () => {
      cssW = canvas.offsetWidth;
      cssH = canvas.offsetHeight;
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      initStars(cssW, cssH);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time) => {
      if (document.hidden) {
        animationId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, cssW, cssH);

      stars.forEach((s) => {
        // Repulsion from mouse
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < REPEL_RADIUS && dist > 0) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_FORCE;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
        }

        s.vx += (s.originX - s.x) * EASE_BACK;
        s.vy += (s.originY - s.y) * EASE_BACK;
        s.vx *= 0.88;
        s.vy *= 0.88;
        s.x += s.vx;
        s.y += s.vy;

        // Blinking logic using time
        const alpha = s.baseOpacity * (0.4 + 0.6 * Math.sin(time * s.speed + s.phase));
        drawStar(s.x, s.y, s.r, alpha);
      });

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const line1Words = "HI, I'M AKHIL A".split(" ");

  const charContainerVariants = {
    initial: { opacity: 1 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      y: 15,
      filter: 'blur(8px)',
      transition: {
        duration: 0.6,
      },
    },
  };

  const charVariants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      }
    },
  };

  return (
    <div className="hero-section" id="home">
      <canvas ref={canvasRef} className="hero-stars-canvas" />
      <div className="hero-orbs-container" aria-hidden="true">
        <div className="hero-orb hero-orb-purple"></div>
        <div className="hero-orb hero-orb-blue"></div>
        <div className="hero-orb hero-orb-indigo"></div>
      </div>
      <div className="hero-glow hero-glow--right" />
      <div className="hero-content">
        <div className="hero-left-column">
          <div className="hero-reference-style">
            <motion.h1
              className="hero-heading-serif"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <div
                style={{ display: 'flex', flexWrap: 'wrap' }}
                className="hero-text-crystal-gradient"
              >
                {line1Words.map((word, i) => (
                  <motion.span
                    key={i}
                    variants={wordVariants}
                    style={{ display: 'inline-block', marginRight: '0.25em' }}
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="hero-role-container">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex].text}
                    variants={charContainerVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className={roles[roleIndex].class}
                    style={{ display: 'inline-block' }}
                  >
                    {roles[roleIndex].text.split("").map((char, i) => (
                      <motion.span
                        key={i}
                        variants={charVariants}
                        style={{ display: 'inline-block' }}
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    ))}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.h1>

            <motion.p
              className="hero-description-clean"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              Full Stack Developer building modern, scalable web applications with clean UI and strong backend architecture.
            </motion.p>

            <motion.div
              className="hero-social-strip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 1 }}
            >
              <a href="https://www.linkedin.com/in/akhil-a-1a490b343" target="_blank" rel="noopener noreferrer" className="hero-ref-icon">
                <FaLinkedinIn />
              </a>
              <a href="https://github.com/AKHIL-565" target="_blank" rel="noopener noreferrer" className="hero-ref-icon">
                <FaGithub />
              </a>
              <a href="mailto:akhil.a.dev21@gmail.com" className="hero-ref-icon">
                <MdEmail />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.8 }}
          >
            <a href="#contact" className="hero-btn hero-btn--primary">
              Contact us
            </a>
            <a href="https://drive.google.com/file/d/1y8Hkd_-CzQtnNRSEsUif36QtPK15FT45/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="hero-btn hero-btn--outline">
              View Resume
            </a>
          </motion.div>
        </div>

        <div className="hero-right-column">
          <div className="hero-animation">
            <div className="tech-icon react" title="React.js"><FaReact /></div>
            <div className="tech-icon node" title="Node.js"><FaNodeJs /></div>
            <div className="tech-icon mongo" title="MongoDB"><SiMongodb /></div>
            <div className="tech-icon js" title="JavaScript"><SiJavascript /></div>
            <div className="tech-icon github" title="GitHub"><FaGithub /></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
