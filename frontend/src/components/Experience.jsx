import { motion } from 'framer-motion';
import { Award, GraduationCap, Code } from 'lucide-react';

export default function Experience() {
  const certifications = [
    { title: 'Full Stack Development', issuer: 'Red & White Skill Education' },
    { title: 'Responsive Web Design', issuer: 'Professional Certification' },
    { title: 'Mastering JavaScript', issuer: 'Professional Certification' },
    { title: 'TechWar', issuer: 'Competition/Hackathon' }
  ];

  return (
    <section id="experience" className="py-32 relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-blue-400 font-bold tracking-wider uppercase text-sm mb-2 block">Academics & Achievements</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Education & <span className="text-gradient">Certificates</span></h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        
        {/* Education Box */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-10 rounded-3xl border border-slate-700/50 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl z-0" />
          <div className="flex items-center gap-4 mb-8 relative z-10">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
              <GraduationCap size={28} />
            </div>
            <h3 className="text-3xl font-bold text-white">Education</h3>
          </div>

          <div className="space-y-8 relative z-10">
            <div className="border-l-2 border-slate-700 pl-6 pb-2">
              <h4 className="text-xl font-bold text-white mb-1">Full Stack Development Course</h4>
              <p className="text-blue-400 font-medium mb-3">Red & White Skill Education, Gandhinagar</p>
              <p className="text-slate-400 text-sm leading-relaxed">Completed a rigorous, hands-on curriculum encompassing complete web architectures, from responsive frontends to fully secured backends and database systems.</p>
            </div>
            
            <div className="border-l-2 border-slate-700 pl-6 pb-2">
              <h4 className="text-xl font-bold text-white mb-1">On-going Schooling</h4>
              <p className="text-purple-400 font-medium mb-3">12th Grade Student</p>
              <p className="text-slate-400 text-sm leading-relaxed">Aggressively balancing formal higher-secondary education with a massive passion for IT and programming paradigms.</p>
            </div>
          </div>
        </motion.div>

        {/* Certificates Box */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass p-10 rounded-3xl border border-slate-700/50 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl z-0" />
          <div className="flex items-center gap-4 mb-8 relative z-10">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
              <Award size={28} />
            </div>
            <h3 className="text-3xl font-bold text-white">Certificates & Awards</h3>
          </div>

          <div className="space-y-5 relative z-10">
            {certifications.map((cert, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl hover:bg-slate-800/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Code size={16} className="text-slate-400" />
                  <div>
                    <h4 className="text-white font-medium text-sm md:text-base">{cert.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
