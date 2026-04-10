import { motion } from 'framer-motion';
import { 
  Code2, Database, Layout, Terminal, CheckCircle2, 
  Brain, Shield, Blocks
} from 'lucide-react';

export default function About() {
  const cards = [
    { icon: <Layout className="text-blue-400" size={32} />, title: 'Frontend Developer', desc: 'React.js, Tailwind CSS, Bootstrap, HTML5, CSS3, JS (ES6+).' },
    { icon: <Database className="text-purple-400" size={32} />, title: 'Backend Developer', desc: 'Node.js, Express.js, MongoDB, Mongoose, RESTful APIs.' },
    { icon: <Brain className="text-cyan-400" size={32} />, title: 'AI & Modern Tools', desc: 'Prompt Engineering, ChatGPT, Basic AI Concepts & Integration.' },
    { icon: <Shield className="text-emerald-400" size={32} />, title: 'Security & Tools', desc: 'JWT Authentication, bcryptjs, Postman, Git, Firebase.' }
  ];

  const softSkills = [
    "Problem-Solving",
    "Team Collaboration",
    "Effective Communication",
    "Time Management",
    "Quick Learner"
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-600/10 rounded-full blur-[100px] -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <span className="text-purple-400 font-bold tracking-wider uppercase text-sm mb-2 block">Career Objective</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">About <span className="text-gradient">Jetavat Manasvi</span></h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
      </motion.div>

      <div className="grid xl:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="space-y-6"
        >
          <div className="glass p-8 rounded-3xl relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
            <h3 className="text-2xl font-bold text-white mb-6">Hello! I am Manasvi.</h3>
            
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              My goal is to begin my career as a <strong className="text-white">Full Stack Developer</strong> in a growth-oriented organization. I want to apply the skills and knowledge I gained from <strong className="text-white">Red & White Skill Education</strong> in Full Stack Development to make an impact.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              As a fresher, I am eager to contribute to building responsive and scalable web applications using modern technologies. I strongly believe in the MVC Architecture, writing clean CRUD operations, and I continuously dedicate myself to learning and enhancing my technical expertise.
            </p>
            
            <h4 className="text-xl font-bold text-white mb-4">Soft Skills & Highlights</h4>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {softSkills.map((value, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-blue-400" size={18} />
                  <span className="text-slate-200 font-medium text-sm">{value}</span>
                </motion.div>
              ))}
            </div>
            
            <div className="inline-block px-8 py-4 rounded-xl border-l-4 border-l-purple-500 bg-slate-800/40 w-full mt-4">
              <p className="text-slate-100 font-medium italic">"Dedicated to responsive web design and secure infrastructures."</p>
            </div>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15, type: 'spring' }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl transition-all border border-slate-700/50 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col justify-center"
            >
              <div className="mb-6 bg-slate-800/80 w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
