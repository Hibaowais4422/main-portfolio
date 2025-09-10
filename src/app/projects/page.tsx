"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Projects() {
  // Define projects data
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      description:
"A full-stack e-commerce site (ShopEase) built with Next.js and Sanity CMS, featuring dynamic product management, responsive design, and secure payments. Demonstrates proficiency in modern web development and headless CMS integration.",
      image: "/web2.png",
      technologies: [ "Nextjs","SanityCMS" ,"React","TailwindCss"],
      demoLink:"https://example.com/demo3",
      codeLink: "https://github.com/yourusername/taskapp",
      featured: true,
    },
   
    
    {
      id: 2,
      title: "Furniture Castle Website",
      description:
"A responsive furniture store website (Furniture Castle) designed in Figma and coded with Next.js. Demonstrates strong UI/UX skills by converting designs into a fast, mobile-friendly static site.",
      image: "/web.png",
      technologies: ["React ", "Nextjs", "TailwindCss"],
      demoLink: "https://vercel.com/hibaowais4422s-projects/ui-ux-hackathon-e-website",
      codeLink: "https://github.com/Hibaowais4422/UI-UX-Hackathon--e-website",
      featured: true,
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "A weather dashboard that displays current weather conditions and forecasts for multiple locations. Uses OpenWeatherMap API and features a clean, intuitive interface.",
      image: "/wed.png",
      technologies: ["React", "OpenWeatherMap API", "Next.js", "TailwindCss"],
      demoLink: "https://example.com/demo4",
      codeLink: "https://github.com/yourusername/weather",
      featured: false,
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
"A clean, responsive personal portfolio built with Next.js to showcase my frontend development skills. This was my first hands-on experience with Next.js, demonstrating core competencies in modern web development.",
      image: "/pro.png",
      technologies: ["Next.js", "TailwindCSS",  "TypeScript"],
      demoLink: "https://vercel.com/hibaowais4422s-projects/my-first-portfolio-ozmt",
      codeLink: "https://github.com/Hibaowais4422/myFirstPortfolio",
      featured: true,
    },
   
    {
      id: 5,
      title: " Student ID Card",
      description:
 'A clean and simple Student ID Card template designed using Next.js and CSS. This static project demonstrates the layout and structure for government college ID cards, with placeholder data for students.',
      image: "/card.png",
      technologies: ["Next.js",  "TailwindCSS"],
      demoLink: "https://example.com/demo5",
      codeLink: "https://github.com/yourusername/blog",
      featured: false,
    },
{
  id: 6,
  title: "Interactive Birthday Website",
  description:
"A personalized birthday website built with Next.js, featuring multiple pages, image galleries, and creative animations. I integrated different libraries to create smooth transitions, dynamic effects, and an engaging user experience. This project demonstrates my ability to combine design creativity with modern frontend technologies for unique and memorable digital experiences.",
  image: "/birthday.png",
  technologies: ["Next.js", "TailwindCSS", "Framer Motion", "React Libraries"],
  demoLink: "https://your-birthday-demo-link-here",
  codeLink: "https://github.com/Hibaowais4422/birthday-wish-site",
  featured: false
},
 {
  id: 7,
  title: "Unit Converter",
  description:
"A versatile unit converter built with Python, UV, and Streamlit. It allows users to quickly convert between multiple units like length, weight, and temperature with a clean and responsive interface. This project highlights my ability to integrate Python logic with an interactive Streamlit frontend.",
  image: "/unit-converter output.png",
  technologies: ["Python", "Streamlit", "UV"],
  demoLink: "https://your-demo-link-here",
  codeLink: "https://github.com/Hibaowais4422/unit-converter",
  featured: true
},
   
 {
  id: 8,
  title: "Password Strength Meter",
  description:
"A Python and Streamlit-based password strength checker that evaluates user passwords in real-time. It measures strength based on length, digits, case sensitivity, and special characters, providing instant feedback to improve weak passwords. This project demonstrates practical use of regex, control flow, and interactive UI design.",
  image: "/password py.png",
  technologies: ["Python", "Streamlit", "UV"],
  demoLink: "https://your-demo-link-here",
  codeLink: "https://github.com/Hibaowais4422/password-strength-meter",
  featured: false
},
{
  id: 9,
  title: "Quiz Application",
  description:
"A Python-powered interactive quiz app featuring 50 questions to test knowledge in multiple categories. Initially built in HTML, I later enhanced it with Python logic to handle scoring, question navigation, and instant feedback. This project highlights my skills in combining frontend design with Python backend logic for real-world learning applications.",
  image: "/quizpy.png",
  technologies: ["Python", "HTML", "Streamlit"],
  demoLink: "https://your-demo-link-here",
  codeLink: "https://github.com/Hibaowais4422/quiz-app",
  featured: false
},

  ];

  return (
    <div className="min-h-screen pt-12 pb-12">
      {/* Animated Background */}
      <motion.div
        className="fixed inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Main gradient background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/15 to-primary/20"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        
        {/* Animated circles */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [-50, 50, -50],
            y: [-50, 50, -50],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [50, -50, 50],
            y: [50, -50, 50],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />

        {/* Additional floating elements */}
        <motion.div
          className="absolute top-1/3 right-1/3 w-32 h-32 rounded-full bg-primary/15 blur-2xl"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-48 h-48 rounded-full bg-accent/15 blur-2xl"
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        
        {/* Enhanced grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808015_1px,transparent_1px),linear-gradient(to_bottom,#80808015_1px,transparent_1px)] bg-[size:24px_24px] opacity-70" />
        
        {/* Enhanced shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "loop",
          }}
        />

        {/* Additional light beams */}
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)",
          }}
          animate={{
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </motion.div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.h1 
          className="text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My <span className="text-primary">Projects</span>
        </motion.h1>

        <motion.div 
          className="max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-center text-lg text-muted-foreground">
            Here are some of the projects I&apos;ve worked on. Each project represents my skills,
            problem-solving abilities, and passion for creating exceptional web experiences.
          </p>
        </motion.div>

        {/* Featured Projects */}
      
        {/* All Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.h2 
            className="text-2xl font-semibold mb-8 text-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            All Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={project.id} 
                className="card group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div 
                  className="relative h-48 mb-4 overflow-hidden rounded"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>
                <motion.h3 
                  className="text-xl font-semibold mb-2"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {project.title}
                </motion.h3>
                <motion.p 
                  className="text-muted-foreground mb-4 line-clamp-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + (index * 0.1) }}
                >
                  {project.description}
                </motion.p>
                <motion.div 
                  className="flex flex-wrap gap-2 mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
                >
                  {project.technologies.slice(0, 3).map((tech) => (
                    <motion.span
                      key={tech}
                      className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                  {project.technologies.length > 3 && (
                    <motion.span 
                      className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      +{project.technologies.length - 3} more
                    </motion.span>
                  )}
                </motion.div>
                <motion.div 
                  className="flex gap-4 mt-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 + (index * 0.1) }}
                >
                  <motion.a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Code
                  </motion.a>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.h2 
            className="text-2xl font-semibold mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            Interested in working together?
          </motion.h2>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/contact" className="btn btn-primary px-8 py-3">
              Get In Touch
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
} 