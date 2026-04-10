import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 8,
      title: 'Admin Panel (Full Stack)',
      category: 'Fullstack',
      desc: 'A comprehensive full-stack admin panel application with advanced management features, responsive UI, data tracking, and secure authentication.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubLink: 'https://github.com/Manasvi2102/Admin-panel-project',
    },
    {
      id: 9,
      title: 'Resume Checker (Full Stack)',
      category: 'Fullstack',
      desc: 'An automated full-stack resume evaluation platform that intelligently grades applicant resumes and provides actionable feedback.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubLink: 'https://github.com/Manasvi2102/Full_stack_resume_checker',
    },
    {
      id: 10,
      title: 'Resume Maker (Full Stack)',
      category: 'Fullstack',
      desc: 'An intuitive full-stack resume builder allowing users to create, edit, preview, and securely export professional resumes seamlessly.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      githubLink: 'https://github.com/Manasvi2102/Resume_checker',
    },
    {
      id: 7,
      title: 'Book-Store (Full Stack)',
      category: 'Fullstack',
      desc: 'Developed a full-stack bookstore platform with JWT-based authentication and role-based access. Features book browsing, cart, and order management.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      githubLink: 'https://github.com/Manasvi2102/Bookstore_final_project',
    },
    {
      id: 3,
      title: 'BookShowtime',
      category: 'Frontend',
      desc: 'Team Project. Developed a movie seat booking application with theater-style seating, booking popup, and ticket summary using React and localStorage.',
      tech: ['React', 'localStorage', 'CSS'],
      githubLink: '',
    },
    {
      id: 1,
      title: 'E-Shop Platform',
      category: 'Frontend',
      desc: 'Created using ReactJS & Tailwind CSS. Special Feature: Theme Changer – change the entire look (icons, buttons & highlights) with just one click!',
      tech: ['React.js', 'Tailwind CSS'],
      githubLink: '',
    },
    {
      id: 6,
      title: 'Audira',
      category: 'Frontend',
      desc: 'Developed interactive animations and modern UI using React, GSAP, and Tailwind CSS for a premium web experience.',
      tech: ['React.js', 'GSAP', 'Tailwind CSS'],
      githubLink: '',
    },
    {
      id: 5,
      title: 'Giftoria',
      category: 'Frontend',
      desc: 'A Gift Shop website featuring a stylish dark/light mode toggle effect with beautiful scroll loading animations.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      githubLink: '',
    },
    {
      id: 2,
      title: 'NETFLIX-CLONE',
      category: 'Frontend',
      desc: 'Fully responsive replica of the Netflix streaming interface created using Jquery and pure CSS handling.',
      tech: ['jQuery', 'HTML', 'CSS'],
      githubLink: '',
    },
    {
      id: 4,
      title: 'Cara-Clone',
      category: 'Frontend',
      desc: 'A robust clone interface created primarily using HTML, CSS, Javascript, and Bootstrap frameworks.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      githubLink: '',
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <span className="text-purple-400 font-bold tracking-wider uppercase text-sm mb-2 block">My Work</span>
        <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8" />
      </motion.div>

      <motion.div layout className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
        <AnimatePresence>
          {projects.map((project, idx) => (
            <motion.a
              href={project.githubLink || '#'}
              target="_blank"
              rel="noopener noreferrer"
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={project.id}
              className="glass rounded-2xl overflow-hidden group border border-slate-700/50 hover:border-purple-500/50 transition-all flex flex-col h-full cursor-pointer hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] no-underline outline-none"
            >
              <div className="p-8 flex flex-col flex-grow relative">
                {/* Decorative background glow per card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-bl-full -z-10 group-hover:bg-purple-500/20 transition-colors duration-500" />

                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-slate-800/80 rounded-xl flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                    <Code size={24} />
                  </div>
                  <span className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs rounded-full border border-slate-700 font-medium whitespace-nowrap">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-8 text-sm leading-relaxed flex-grow">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mt-auto relative z-10 w-full">
                  {project.tech.map((t, index) => (
                    <span key={index} className="px-3 py-1 bg-slate-900/50 text-blue-300 text-xs rounded-full border border-blue-900/30">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
