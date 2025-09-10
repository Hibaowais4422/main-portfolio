// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";

// export default function Skills() {
//   // Define skill categories and their respective skills
//   const skillCategories = [
//     {
//       name: "Frontend Development",
//       skills: [
//         { name: "HTML5", level: 95 },
//         { name: "CSS3", level: 90 },
//         { name: "JavaScript", level: 92 },
//         { name: "TypeScript", level: 88 },
//         { name: "React", level: 90 },
//         { name: "Next.js", level: 85 },
//         { name: "TailwindCSS", level: 88 },
//         { name: "Responsive Design", level: 95 },
//       ],
//     },
//     {
//       name: "Backend Development",
//       skills: [
//         { name: "Node.js", level: 85 },
//         // { name: "Express.js", level: 82 },
//         // 
//         { name: "Python", level: 60 },
//     { name: "Sanity CMS", level: 60 },
//       ],
//     },
//     {
//       name: "Tools & Others",
//       skills: [
//         { name: "Git & GitHub", level: 92 },
//         // { name: "Docker", level: 75 },
//         // { name: "CI/CD", level: 80 },
//         // { name: "Webpack", level: 85 },
//         { name: "Figma", level: 70 },
//         { name: "Performance Optimization", level: 85 },
//       ],
//     },
//   ];

//   return (
//     <div className="min-h-screen relative overflow-hidden pt-12 pb-12">
//       {/* Animated Background */}
//       <motion.div
//         className="absolute inset-0 -z-10"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1.5 }}
//       >
//         {/* Main gradient background */}
//         <motion.div
//           className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/15 to-primary/20"
//           animate={{
//             backgroundPosition: ["0% 0%", "100% 100%"],
//           }}
//           transition={{
//             duration: 15,
//             repeat: Infinity,
//             repeatType: "reverse",
//           }}
//         />
        
//         {/* Animated circles */}
//         <motion.div
//           className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
//           animate={{
//             scale: [1, 1.2, 1],
//             x: [-50, 50, -50],
//             y: [-50, 50, -50],
//           }}
//           transition={{
//             duration: 20,
//             repeat: Infinity,
//             repeatType: "reverse",
//           }}
//         />
//         <motion.div
//           className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/20 blur-3xl"
//           animate={{
//             scale: [1, 1.3, 1],
//             x: [50, -50, 50],
//             y: [50, -50, 50],
//           }}
//           transition={{
//             duration: 25,
//             repeat: Infinity,
//             repeatType: "reverse",
//           }}
//         />

//         {/* Additional floating elements */}
//         <motion.div
//           className="absolute top-1/3 right-1/3 w-32 h-32 rounded-full bg-primary/15 blur-2xl"
//           animate={{
//             scale: [1, 1.1, 1],
//             x: [0, 30, 0],
//             y: [0, -30, 0],
//           }}
//           transition={{
//             duration: 15,
//             repeat: Infinity,
//             repeatType: "reverse",
//           }}
//         />
//         <motion.div
//           className="absolute bottom-1/3 left-1/3 w-48 h-48 rounded-full bg-accent/15 blur-2xl"
//           animate={{
//             scale: [1, 1.15, 1],
//             x: [0, -40, 0],
//             y: [0, 40, 0],
//           }}
//           transition={{
//             duration: 18,
//             repeat: Infinity,
//             repeatType: "reverse",
//           }}
//         />
        
//         {/* Enhanced grid pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808015_1px,transparent_1px),linear-gradient(to_bottom,#80808015_1px,transparent_1px)] bg-[size:24px_24px] opacity-70" />
        
//         {/* Enhanced shimmer effect */}
//         <motion.div
//           className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
//           animate={{
//             x: ["-100%", "100%"],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             repeatType: "loop",
//           }}
//         />

//         {/* Additional light beams */}
//         <motion.div
//           className="absolute top-0 left-0 w-full h-full"
//           style={{
//             background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)",
//           }}
//           animate={{
//             opacity: [0.4, 0.6, 0.4],
//           }}
//           transition={{
//             duration: 10,
//             repeat: Infinity,
//             repeatType: "reverse",
//           }}
//         />
//       </motion.div>

//       <div className="container mx-auto px-4 py-20">
//         <motion.h1 
//           className="text-2xl font-bold mb-12 text-center"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           My <span className="text-primary">Skills</span>
//         </motion.h1>

//         <div className="max-w-1xl mx-auto mb-16">
//           <motion.p 
//             className="text-center text-lg text-muted-foreground mb-8"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//           >
//             I've acquired a diverse set of skills throughout my career as a web developer.
//             Here's a comprehensive overview of my technical expertise and proficiency levels.
//           </motion.p>
//         </div>

//         <div className="space-y-12">
//           {skillCategories.map((category, categoryIndex) => (
//             <motion.div 
//               key={category.name} 
//               className="card"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: categoryIndex * 0.5 }}
//             >
//               <motion.h2 
//                 className="text-2xl font-semibold mb-8 text-center"
//                 whileHover={{ scale: 1.05 }}
//                 transition={{ duration: 0.3 }}
//               >
//                 {category.name}
//               </motion.h2>
//               <div className="grid grid-cols-2 gap-6">
//                 {category.skills.map((skill, skillIndex) => (
//                   <motion.div 
//                     key={skill.name} 
//                     className="space-y-2"
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.5, delay: (categoryIndex * 0.5) + (skillIndex * 0.1) }}
//                   >
//                     <div className="flex justify-between">
//                       <span className="font-medium">{skill.name}</span>
//                       <span className="text-muted-foreground">{skill.level}%</span>
//                     </div>
//                     <motion.div 
//                       className="w-full bg-muted rounded-full h-2.5"
//                       initial={{ width: 0 }}
//                       animate={{ width: "100%" }}
//                       transition={{ duration: 1, delay: (categoryIndex * 0.5) + (skillIndex * 0.1) }}
//                     >
//                       <motion.div
//                         className="bg-primary h-2.5 rounded-full"
//                         initial={{ width: 0 }}
//                         animate={{ width: `${skill.level}%` }}
//                         transition={{ duration: 1, delay: (categoryIndex * 0.5) + (skillIndex * 0.1) }}
//                       />
//                     </motion.div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Additional Skills */}
//         <motion.div 
//           className="card mt-16"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.6 }}
//         >
//           <motion.h2 
//             className="text-2xl font-semibold mb-8 text-center"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             Additional Skills
//           </motion.h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//             {[
//               "UI/UX Design",
//               "SEO Optimization",
//               "Web Accessibility",
             
//               "Problem Solving",
//               "Team Collaboration",
//               "Project Management",
//             ].map((skill, index) => (
//               <motion.div
//                 key={skill}
//                 className="bg-card border border-border rounded-lg p-4 text-center hover:border-primary transition-colors"
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
//                 whileHover={{ 
//                   scale: 1.05,
//                   backgroundColor: "var(--primary)",
//                   color: "white",
//                   borderColor: "var(--primary)"
//                 }}
//               >
//                 {skill}
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Certifications */}
//         {/* <motion.div 
//           className="card mt-16"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.8 }}
//         >
//           <motion.h2 
//             className="text-2xl font-semibold mb-8 text-center"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             Certifications
//           </motion.h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {[
//               { title: "React Developer Certification", issuer: "Meta, 2022" },
//               { title: "Full Stack Web Development", issuer: "Udemy, 2021" },
//               { title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp, 2020" },
//               { title: "Responsive Web Design", issuer: "freeCodeCamp, 2019" },
//             ].map((cert, index) => (
//               <motion.div 
//                 key={cert.title}
//                 className="border-l-4 border-primary pl-4 py-2"
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
//                 whileHover={{ x: 10 }}
//               >
//                 <h3 className="text-lg font-medium">{cert.title}</h3>
//                 <p className="text-muted-foreground">{cert.issuer}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div> */}

//         {/* CTA */}
//         <motion.div 
//           className="text-center mt-16"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 1 }}
//         >
//           <motion.h2 
//             className="text-2xl font-semibold mb-6"
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.3 }}
//           >
//             Want to see my skills in action?
//           </motion.h2>
//           <div className="flex flex-wrap gap-4 justify-center">
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link href="/projects" className="btn btn-primary px-8 py-3">
//                 View My Projects
//               </Link>
//             </motion.div>
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <Link href="/contact" className="btn btn-outline px-8 py-3">
//                 Get In Touch
//               </Link>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// } 
"use client";

import { motion } from "framer-motion";
import {  Cpu, Palette, Settings } from "lucide-react";
import Link from "next/link";
export default function Skills() {
  const skillCategories = [
    {
      name: "Frontend Development",
      icon: <Palette className="w-5 h-5" />,
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript", level: 92 },
        { name: "TypeScript", level: 88 },
        { name: "React", level: 90 },
        { name: "Next.js", level: 85 },
        { name: "TailwindCSS", level: 88 },
        { name: "Responsive Design", level: 95 },
      ],
    },
    {
      name: "Backend & CMS",
      icon: <Cpu className="w-5 h-5" />,
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Python", level: 60 },
        { name: "Sanity CMS", level: 60 },
      ],
    },
    {
      name: "Tools & Others",
      icon: <Settings className="w-5 h-5" />,
      skills: [
        { name: "Git & GitHub", level: 92 },
        { name: "Figma", level: 70 },
        { name: "Performance Optimization", level: 85 },
      ],
    },
  ];

  const additionalSkills = [
    "UI/UX Design",
    "SEO Optimization",
    "Web Accessibility",
    "Problem Solving",
    "Team Collaboration",
    "Project Management",
  ];

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            whileHover={{ scale: 1.02 }}
          >
            My <span className="text-primary">Skills</span>
          </motion.h1>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Technologies I work with and my proficiency levels
          </motion.p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  {category.icon}
                </div>
                <h2 className="text-xl font-semibold">{category.name}</h2>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + (skillIndex * 0.05) }}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <motion.div
                        className="bg-primary h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.3 + (skillIndex * 0.05) }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
    {/* Compact Additional Skills Section */}
<motion.div
  className="max-w-3xl mx-auto bg-card border border-border rounded-xl p-6 mb-12"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
>
  {/* Compact Header */}
  <div className="flex flex-col items-center mb-6">
    <motion.div 
      className="bg-primary/10 p-2 rounded-lg mb-3"
      whileHover={{ rotate: 10 }}
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-5 h-5 text-primary" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    </motion.div>
    <h2 className="text-xl font-semibold text-center">Additional Skills</h2>
  </div>

  {/* Tight Skills Grid */}
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 px-4">
    {additionalSkills.map((skill, index) => (
      <motion.div
        key={skill}
        className="relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          duration: 0.3,
          delay: 0.1 + (index * 0.05)
        }}
      >
        <div className="bg-muted/50 hover:bg-primary/5 border border-border/50 rounded-lg px-3 py-2 text-center text-sm transition-colors cursor-default">
          {skill}
        </div>
      </motion.div>
    ))}
  </div>

  
</motion.div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <motion.h2 
            className="text-2xl font-semibold mb-6"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            Want to see my skills in action?
          </motion.h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/projects" className="btn btn-primary px-8 py-3">
                View My Projects
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/contact" className="btn btn-outline px-8 py-3">
                Get In Touch
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}