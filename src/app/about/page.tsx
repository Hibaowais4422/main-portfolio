"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import "../about/styles/custom.css";

export default function About() {
  return (
    <div className="min-h-screen relative overflow-hidden pt-12 pb-12">
      {/* Original Animated Background */}
      <motion.div
        className="absolute inset-0 -z-10"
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

      {/* Improved UI Content */}
      <div className="container mx-auto px-4 py-20">
        <motion.h1 
          className="text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About <span className="text-primary">Me</span>
        </motion.h1>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.h2 
              className="text-2xl font-semibold mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
             I&apos;m Hiba Owais
            </motion.h2>
            <motion.p 
              className="text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
               A passionate web developer specializing in front-end development with React and Next.js. 
              My journey in technology began with Computer Science studies and has evolved through 
              hands-on experience and specialized training.
            </motion.p>
            <motion.p 
              className="text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Currently enrolled in the Governor Sindh IT Initiative – Web 3.0 & Metaverse Program,
              I&apos;m expanding my skills in cutting-edge technologies while building modern web applications.
            </motion.p>
            <motion.p 
              className="text-muted-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              My foundation includes Computer Science fundamentals from college  and 
              I&apos;m now focused on mastering modern web development to create impactful digital experiences.
            </motion.p>
          </motion.div>
          
          {/* <motion.div 
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div 
              className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-full border-4 border-primary shadow-xl bg-card"
              whileHover={{ 
                scale: 1.04,
                boxShadow: "0 8px 32px 0 rgba(99,102,241,0.25)"
              }}
              transition={{ duration: 0.3 }}
            >
               <div className="relative w-72 h-72">
    <div className="absolute inset-0 rounded-[15%] rotate-45 border-8 border-green-400 z-0" />
    <img
      src="/picd.jpg"
      alt="Hiba Owais"
      className="relative w-full h-full object-cover rounded-[15%] rotate-45 scale-[1.05]"
    />
  </div>



            </motion.div>
          </motion.div> */}
          <motion.div 
            className="order-1 md:order-2 flex justify-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Enhanced Profile Image Container */}
            <motion.div 
              className="relative group"
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              {/* Decorative Background Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
              
                                            {/* Main Image Container */}
               <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
                 {/* Enhanced Decorative Border Rings */}
                 <div className="absolute inset-0 rounded-full border-4 border-primary/40 animate-pulse" />
                 <div className="absolute inset-3 rounded-full border-2 border-accent/50" />
                 <div className="absolute inset-6 rounded-full border border-white/30" />
                 
                 {/* Glowing Background Effect */}
                 <div className="absolute -inset-2 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                 
                 {/* Image Background Fallback */}
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-accent/15 rounded-full" />
                
                 {/* Profile Image */}
                 <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl profile-image-container">
                   <Image
                     src="/p1.png"
                     alt="Hiba Owais - Web Developer"
                     width={300}
                     height={300}
                                           className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-105"
                     priority
                     quality={100}
                     placeholder="blur"
                     blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                     onError={(e) => {
                       console.log('Image failed to load:', e);
                       // Fallback to alternative image if main image fails
                       const imgElement = e.target as HTMLImageElement;
                       if (imgElement) {
                         imgElement.src = "/pic.jpg"; // Fallback image
                       }
                     }}
                     style={{
                       imageRendering: 'crisp-edges'
                     }}
                   />
                   
                   {/* Simple Top Overlay Only */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                 </div>
                 
                 {/* Enhanced Floating Decorative Elements */}
                 <motion.div
                   className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full shadow-xl"
                   animate={{
                     scale: [1, 1.3, 1],
                     rotate: [0, 180, 360],
                     y: [0, -10, 0],
                   }}
                   transition={{
                     duration: 4,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                 />
                 <motion.div
                   className="absolute -bottom-3 -left-3 w-6 h-6 bg-gradient-to-br from-accent to-primary rounded-full shadow-xl"
                   animate={{
                     scale: [1, 1.4, 1],
                     rotate: [360, 180, 0],
                     y: [0, 10, 0],
                   }}
                   transition={{
                     duration: 5,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                 />
                 
                 {/* Additional Small Floating Elements */}
                 <motion.div
                   className="absolute top-1/4 -right-2 w-3 h-3 bg-white/60 rounded-full shadow-lg"
                   animate={{
                     scale: [1, 1.2, 1],
                     opacity: [0.6, 1, 0.6],
                   }}
                   transition={{
                     duration: 3,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                 />
                 <motion.div
                   className="absolute bottom-1/4 -left-2 w-2 h-2 bg-white/40 rounded-full shadow-lg"
                   animate={{
                     scale: [1, 1.5, 1],
                     opacity: [0.4, 0.8, 0.4],
                   }}
                   transition={{
                     duration: 2.5,
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                 />
               </div>
            </motion.div>
          </motion.div>

        </motion.div>

        {/* Education Section */}
        {/* <motion.div 
          className="grid grid-cols-1 md:grid-cols-1 gap-12 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div 
            className="bg-white bg-opacity-80 backdrop-blur-sm rounded-xl p-6 shadow-lg"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <motion.h2 
              className="text-2xl font-semibold mb-6 flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-primary mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </span>
              Education Journey
            </motion.h2>
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <motion.div 
                className="border-l-4 border-primary pl-4 py-2"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-medium">Computer Science Intermediate</h3>
                <p className="text-muted-foreground">Government College</p>
                <p className="mt-2">
                  Learned programming fundamentals including HTML, C++, and C, building my technical foundation.
                </p>
              </motion.div>
              <motion.div 
                className="border-l-4 border-primary pl-4 py-2"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-medium">Web 3.0 & Metaverse Program</h3>
                <p className="text-muted-foreground">Governor Sindh IT Initiative (Ongoing)</p>
                <p className="mt-2">
                  Advanced training in modern web development technologies that launched my professional journey.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div> */}
 <motion.div 
  className="mb-20"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
>
  <motion.h2 
    className="text-2xl md:text-3xl font-bold mb-8 text-center text-foreground"
    whileHover={{ scale: 1.01 }}
    transition={{ duration: 0.3 }}
  >
    My <span className="text-primary">Education</span>
  </motion.h2>
  
  <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
    <motion.div
      className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-border"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-start gap-4">
        <motion.div 
          className="bg-primary/10 p-3 rounded-lg"
          whileHover={{ rotate: 15 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M12 14l9-5-9-5-9 5 9 5z" />
            <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </motion.div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Computer Science Intermediate</h3>
          <p className="text-muted-foreground mb-2 mt-2">Government College</p>
          <p className="text-muted-foreground">
            Learned programming fundamentals including HTML, C++, and C, building my technical foundation.
          </p>
        </div>
      </div>
    </motion.div>

    <motion.div
      className="bg-card p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-border"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-start gap-4">
        <motion.div 
          className="bg-accent/10 p-3 rounded-lg"
          whileHover={{ rotate: 15 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </motion.div>
        <div>
          <h3 className="text-2lg font-semibold text-foreground">Web 3.0 & Metaverse Program</h3>
          <p className="text-muted-foreground mb-4 mt-2 ">Governor Sindh IT Initiative (Ongoing)</p>
          <p className="text-muted-foreground">
            Advanced training in modern web development technologies that launched my professional journey.
          </p>
        </div>
      </div>
    </motion.div>
  </div>
</motion.div>
        {/* CTA */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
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