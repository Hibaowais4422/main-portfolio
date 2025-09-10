"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import About from "@/app/about/page"

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Animated Background */}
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

      {/* Hero Section */}
      <section className=" text-xl min-h-screen flex items-center justify-center py-20 md:py-28">
        <div className=" container mx-auto px-4 flex flex-col items-center justify-center text-center gap-12">
          <motion.div className="space-y-6">
            <motion.h1 className="text-5xl md:text-5xl lg:text-6xl font-bold text-foreground">
              <span className="text-primary">Hello,</span> I&apos;m{" "}
              <motion.span 
                className="text-primary font-[Poppins]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.8,
                  delay: 0.4,
                  type: "spring",
                  stiffness: 100
                }}
              >
                Hiba Owais
              </motion.span>
            </motion.h1>
            <motion.h2 
              className="text-2xl md:text-3xl text-foreground/80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Frontend Web Developer
            </motion.h2>
            <motion.p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              I create beautiful, responsive, and user-friendly websites and applications
              using modern technologies and best practices.
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-4 pt-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/projects" 
                  className="btn btn-primary px-6 py-3"
                >
                  View My Work
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link 
                  href="/contact" 
                  className="btn btn-outline px-6 py-3"
                >
                  Contact Me
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
          <motion.div 
            className="md:w-1/2 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.2 }}
          >
            {/* <motion.div 
              className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-2xl"
              // whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,0,0,0.2)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 mix-blend-overlay" />
              <Image
                src="/images12.jpg"
                alt="Profile"
                width={320}
                height={320}
                className="object-cover w-full h-full transform hover:scale-110 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div> */}
          </motion.div>
        </div>
      </section>
<section>
<About/>
</section>
      {/* Featured Projects Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Featured <span className="text-primary">Projects</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <motion.div 
              className="card group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
            >
              <motion.div 
                className="relative h-48 mb-4 overflow-hidden rounded"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/web2.png"
                  alt="Project 1"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">E-Commerce Website</h3>
              <p className="text-muted-foreground mb-4">
              A full-stack e-commerce site (ShopEase) built with Next.js and Sanity CMS.</p>
              <motion.div whileHover={{ x: 5 }}>
                <Link href="/projects" className="text-primary hover:underline">
                  View Projects →
                </Link>
              </motion.div>
            </motion.div>

            {/* Project Card 2 */}
            <motion.div 
              className="card group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
            >
              <motion.div 
                className="relative h-48 mb-4 overflow-hidden rounded"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/pro.png"
                  alt="Project 2"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">Portfolio Website</h3>
              <p className="text-muted-foreground mb-4">
              My first Next.js portfolio - a minimalist, responsive showcase of my frontend skills.  </p>
              <motion.div whileHover={{ x: 5 }}>
                <Link href="/projects" className="text-primary hover:underline">
                  View Project →
                </Link>
              </motion.div>
            </motion.div>

            {/* Project Card 3 */}
            <motion.div 
              className="card group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)" }}
            >
              <motion.div 
                className="relative h-48 mb-4 overflow-hidden rounded"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/web.png"
                  alt="Project 3"
                  fill
                  className="object-cover"
                />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">Furniture Castle Website</h3>
              <p className="text-muted-foreground mb-4">
              A responsive furniture store website (Furniture Castle) designed in Figma and coded with Next.js.</p>
              <motion.div whileHover={{ x: 5 }}>
                <Link href="/projects" className="text-primary hover:underline">
                  View Project →
                </Link>
              </motion.div>
            </motion.div>
         
          </div>
          <motion.div 
            className="text-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/projects" className="btn btn-outline px-6 py-3">
                View All Projects
              </Link>
            </motion.div>
          </motion.div>
        </div>
        
      </section>

      {/* Skills Overview Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            My <span className="text-primary">Skills</span>
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
            {["React", "Next.js", "TypeScript", "Node.js", "TailwindCSS",  "Git"].map((skill, index) => (
              <motion.div 
                key={skill} 
                className="card py-6 flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: "var(--primary)",
                  color: "white",
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.2)"
                }}
              >
                <span className="text-lg font-medium">{skill}</span>
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="text-center mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/skills" className="btn btn-outline px-6 py-3">
                View All Skills
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
