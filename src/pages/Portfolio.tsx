"use client";
import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MediaGallery from './MediaGallery';
import { Phone, MessageCircleMore, Instagram, Facebook } from "lucide-react";

import VideoCarousel from './VideoCarousel';
import {
  Mail,
  Linkedin,
  Github,
  Twitter,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";

// --- 0. AnimatedBackground Component (NEW) ---
// Place this UP NEAR THE TOP of your file, with your other function definitions
// 1. Component Definition (Must be OUTSIDE the main Portfolio function)
function GlobalBackgroundVideo() {
  return (
    // 'fixed inset-0' and 'z-0' are CRITICAL here
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <video
        autoPlay loop muted playsInline
        className="w-full h-full object-cover"
      >
        <source src="/background-video.mp4" type="video/mp4" /> {/* Path check */}
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/70" />
    </div>
  );
}


function VideoBackground() {
    return (
        <div className="absolute inset-0 z-10 overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
            >
                <source src="/background-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            {/* Optional: Add a dark overlay on the video for better text contrast */}
            <div className="fixed inset-0 z-0 " />
        </div>
    );
}

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();

    // Orb properties - Adjusted colors to match the blue/cyan theme
    const orbs = [
      {
        x: canvas.width * 0.2,
        y: canvas.height * 0.3,
        radius: 200, // Increased radius for better effect
        color: "rgba(0, 204, 255, 0.15)", // Brighter Cyan
        vx: 0.5,
        vy: 0.3,
      },
      {
        x: canvas.width * 0.8,
        y: canvas.height * 0.7,
        radius: 250, // Increased radius for better effect
        color: "rgba(56, 189, 248, 0.15)", // Blue-400
        vx: -0.3,
        vy: 0.4,
      },
      {
        x: canvas.width * 0.5,
        y: canvas.height * 0.5,
        radius: 180,
        color: "rgba(12, 74, 110, 0.1)", // Darker, deep blue/cyan
        vx: 0.2,
        vy: -0.3,
      },
    ];

    let animationFrameId: number;

    const animate = () => {
      // Clear canvas with a very slight opacity to create a trail/glow effect
      ctx.fillStyle = "rgba(2, 6, 23, 0.2)"; // Using base background color with opacity
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw orbs
      orbs.forEach((orb) => {
        orb.x += orb.vx;
        orb.y += orb.vy;

        // Bounce off edges
        if (orb.x - orb.radius < 0 || orb.x + orb.radius > canvas.width)
          orb.vx *= -1;
        if (orb.y - orb.radius < 0 || orb.y + orb.radius > canvas.height)
          orb.vy *= -1;

        // Draw gradient orb
        const gradient = ctx.createRadialGradient(
          orb.x,
          orb.y,
          0,
          orb.x,
          orb.y,
          orb.radius
        );
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradient;
        // Use arc method for a smoother circle draw
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      setCanvasSize();
      // Reset orb positions proportionally after resize
      orbs[0].x = canvas.width * 0.2;
      orbs[0].y = canvas.height * 0.3;
      orbs[1].x = canvas.width * 0.8;
      orbs[1].y = canvas.height * 0.7;
      orbs[2].x = canvas.width * 0.5;
      orbs[2].y = canvas.height * 0.5;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // z-index 0 ensures it sits directly on the background
  return <canvas ref={canvasRef} className="fixed inset-0 z-0" />;
}

// --- 1. ParticleEffect Component ---
function ParticleEffect() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Define CSS animation
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes particle-float {
        0% { transform: translateY(0); opacity: 1; }
        100% { transform: translateY(-100vh); opacity: 0; }
      }
    `;
    document.head.appendChild(styleSheet);

    const createParticle = () => {
      const particle = document.createElement("div");
      const size = Math.random() * 2 + 1;
      const duration = Math.random() * 8 + 6;

      particle.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        top: ${window.innerHeight}px;
        width: ${size}px;
        height: ${size}px;
        background: rgba(56, 189, 248, ${Math.random() * 0.5 + 0.3});
        box-shadow: 0 0 ${size * 1.5}px rgba(56, 189, 248, 0.8);
        border-radius: 50%;
        pointer-events: none;
        animation: particle-float ${duration}s linear forwards;
        animation-delay: ${Math.random() * 5}s;
        z-index: 5;
      `;

      container.appendChild(particle);

      setTimeout(() => {
        particle.remove();
        createParticle();
      }, duration * 1000);
    };

    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      setTimeout(createParticle, Math.random() * 5000);
    }

    return () => {
      document.head.removeChild(styleSheet);
      container.innerHTML = '';
    };
  }, []);

  // z-index 40 ensures it floats over the canvas background (z-0)
  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-40" aria-hidden="true" />;
}


// --- 4. ContactSection Component ---
// ContactSection.js (or .tsx) - Requires importing all necessary icons (Mail, Linkedin, Github, Twitter, Instagram, Facebook, Phone, MessageCircleMore)

function ContactSection() {
const containerVariants = {
hidden: { opacity: 0 },
visible: {
opacity: 1,
transition: {
staggerChildren: 0.1,
},
},
};

const itemVariants = {
hidden: { opacity: 0, y: 20 },
visible: {
opacity: 1,
y: 0,
transition: { duration: 0.6 },
},
};

const socialLinks = [
{ icon: Phone, label: "Call", href: "tel:+917217832613" }, // New Phone Link
{ icon: MessageCircleMore, label: "WhatsApp", href: "https://api.whatsapp.com/send/?phone=917217832613&text&type=phone_number&app_absent=0" }, // New WhatsApp Link
{ icon: Instagram, label: "Instagram", href: "https://www.instagram.com/eleviquecreations" }, // New Instagram Link
{ icon: Facebook, label: "Facebook", href: "https://www.facebook.com/profile.php?id=61572559022754" }, // New Facebook Link
];

return (
<section id="contact" className="relative z-30 py-24 px-4">
<div className="max-w-4xl mx-auto">
<motion.div
variants={containerVariants}
initial="hidden"
whileInView="visible"
viewport={{ once: true }}
className="text-center"
>
<motion.h2
variants={itemVariants}
className="text-4xl md:text-5xl font-bold mb-6 text-cyan-300"
>
Let's Connect
</motion.h2>

<motion.p
variants={itemVariants}
className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
>
Ready to collaborate on your next project? Reach out and let's create
something extraordinary together.
</motion.p>

<motion.div variants={itemVariants} className="mb-12">
<a
href="mailto:cheshtavfx@gmail.com" // Updated main CTA email
className="inline-block px-8 py-3 bg-cyan-400 text-black rounded-full font-semibold hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-400/30"
>
Send a message
</a>
</motion.div>

<motion.div
variants={containerVariants}
className="flex justify-center gap-6 flex-wrap"
>
{socialLinks.map((link) => {
const Icon = link.icon;
return (
<motion.a
key={link.label}
variants={itemVariants}
href={link.href}
className="p-3 rounded-lg border border-cyan-400/30 text-white hover:bg-cyan-400/10 hover:border-cyan-400/60 transition-all duration-300 group shadow-lg shadow-transparent hover:shadow-cyan-400/10"
aria-label={link.label}
>
<Icon className="w-6 h-6 group-hover:scale-110 transition-transform text-cyan-400" />
</motion.a>
);
})}
</motion.div>
</motion.div>
</div>
</section>
);
}
{
  
        {/* Footer */}
        <section>
        <div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-cyan-400/20 text-center text-gray-500"
        >
          <p>© {new Date().getFullYear()} Cheshta. All rights reserved.</p>
        </motion.div>
      </div>
    </section>;
}


// --- 5. Main Portfolio Component ---
export default function Portfolio() {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      document.documentElement.style.setProperty(
        "--scroll",
        `${scrolled * 0.3}px`
      );
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#020617] text-white relative overflow-hidden font-sans">
      
      {/* Background Animated Orbs (Canvas) - NEW */}
      <AnimatedBackground />

      {/* Background Dimming Layer (to ensure content visibility over the orbs) */}
      <div className="fixed inset-0 bg-[#020617] opacity-80 z-10 pointer-events-none" />


      {/* Floating particles (Small dots) */}
      <ParticleEffect />

 {/* Navigation Bar (Centered with mx-auto and wider max-w-7xl for better spacing) */}
<nav className="z-50 sticky top-0 flex justify-between items-center px-4 md:px-10 py-4 bg-[#0b1025]/40 backdrop-blur-md rounded-full mx-auto mt-6 border border-cyan-400/20 max-w-7xl">

    {/* LOGO IMAGE (h-20 size retained) */}
    <a
        href="#home"
        className="flex items-center transition-opacity duration-300 hover:opacity-100"
        aria-label="Home"
    >
        <img
            src="/logo.png"
            alt="Cheshta.AI Logo"
            className="h-20 w-auto filter drop-shadow-lg opacity-100 brightness-125"
        />
    </a>

    {/* Navigation Links (Pushed to the right) */}
    <ul className="flex gap-4 md:gap-8 text-base font-medium">
              {["Images", "Essential", "Impact", "Signature","Contact"].map((item) => ( 
            <li key={item}>
                <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-cyan-300 transition-all duration-200"
                >
                    {item}
                </a>
            </li>
        ))}
    </ul>
</nav>
      {/* Hero Section */}
      {/* Hero Section - CORRECTED STRUCTURE */}
     <section
        id="images"
        // 1. Add min-height to give space, keep z-30 and relative
        className="relative z-30 min-h-screen" 
      >
        
        {/* 2. CALL the component here using JSX syntax */}
        <VideoBackground />

        {/* 3. WRAP content in a div with relative z-20 for visibility */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center pt-24 pb-32 h-full min-h-[80vh] w-full">
            <h1 
                // 🚨 FONT CHANGES HERE 🚨
                // Using font-sans for clean, straight lines (less curvy)
className="text-5xl sm:text-7xl md:text-7xl lg:text-8xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-300 to-white font-sans tracking-wider drop-shadow-lg"            >
                <br /> Explore the <br></br>
                Elevique <i className="italic">Portfolio</i>            </h1>
            <p 
                // Keep the paragraph clean and aligned with the heading
                className="mt-6 max-w-2xl text-gray-300 text-lg font-sans"
            >
                Scroll. Explore. Experience the Elevique magic. 
            </p>
            <a
  href="https://elevique.in/portfolio/"
  target="_blank"
  rel="noopener noreferrer"
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
  className={`mt-10 inline-block px-8 py-3 border-2 border-cyan-400 rounded-full transition-all duration-300 ${
    hovered ? "bg-cyan-400 text-black" : "text-cyan-300"
  }`}
>
  Explore My Work
</a>

            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
                <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-2 bg-primary rounded-full" />
                </div>
            </motion.div>
        </div>
      </section>
      
      <VideoBackground />

       {/* Gallery Section */}
      <MediaGallery />
     
      

      {/* Contact Section */}
      <ContactSection />

      {/* Removed the old CSS gradient style block since the canvas now handles the background */}
    </div>
  );
}