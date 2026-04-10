import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-scroll';

export default function Hero() {
  const nameVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 200 } }
  };

  const name = "MANASVI JETAVAT".split("");

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-36 lg:pt-40 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] -z-10" 
      />
      
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" 
      />

      <div className="text-center max-w-5xl mx-auto relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, type: "spring" }}
          className="inline-block mb-8 px-6 py-2 rounded-full border border-purple-500/40 bg-purple-500/10 text-purple-300 text-sm font-semibold tracking-widest uppercase shadow-[0_0_15px_rgba(168,85,247,0.3)] backdrop-blur-sm"
        >
          ✨ Welcome to my digital space
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-extrabold tracking-normal mb-8"
        >
          <span className="block text-slate-300 text-3xl md:text-5xl mb-4 font-light">Hello, I'm</span>
          <motion.div 
            variants={nameVariants}
            initial="hidden"
            animate="visible"
            className="flex justify-center flex-wrap"
          >
            {name.map((char, index) => (
              <motion.span 
                key={index} 
                variants={letterVariants}
                className={`text-gradient inline-block ${char === " " ? "w-6 md:w-8" : ""}`}
                style={char !== " " ? { 
                  textShadow: '0 0 15px rgba(168, 85, 247, 0.3)' 
                } : {}}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-2xl md:text-4xl font-medium text-slate-300 mb-8"
        >
          A Passionate <span className="text-white font-bold underline decoration-purple-500 decoration-4 underline-offset-8">MERN Stack Developer</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-lg md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          I specialize in transforming complex problems into elegant, scalable, and highly performant digital web experiences. Let's build something extraordinary together.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24 md:mb-32"
        >
          <Link 
            to="projects" 
            smooth 
            duration={500}
            className="group relative px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 overflow-hidden w-full sm:w-auto cursor-pointer shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
            </span>
          </Link>
          
          <a 
            href="https://drive.google.com/file/d/1oMocvD1SiLxWKbq1lmLgRkOAnFRyCQeU/view?usp=sharing" 
            target="_blank"
            className="group px-10 py-5 glass hover:bg-slate-800/80 text-white border border-slate-700/50 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 w-full sm:w-auto shadow-xl hover:border-purple-500/50"
          >
            View Resume <Download size={22} className="group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-400 text-sm font-medium tracking-widest uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1"
        >
          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
