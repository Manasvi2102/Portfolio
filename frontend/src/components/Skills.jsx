import { motion } from 'framer-motion';

export default function Skills() {
  const customSkills = [
    { category: 'Frontend', items: [
      { name: 'React.js', level: 90 },
      { name: 'Tailwind CSS / Bootstrap', level: 85 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5 / CSS3', level: 90 }
    ]},
    { category: 'Backend & Database', items: [
      { name: 'Node.js & Express.js', level: 80 },
      { name: 'MongoDB & Mongoose', level: 85 },
      { name: 'RESTful APIs & CRUD', level: 85 },
      { name: 'JWT & bcryptjs', level: 80 }
    ]},
    { category: 'Tools & AI', items: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'Postman', level: 80 },
      { name: 'Google Firebase', level: 75 },
      { name: 'AI Prompts & Integration', level: 85 }
    ]}
  ];

  return (
    <section id="skills" className="py-24 relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <span className="text-purple-400 font-bold tracking-wider uppercase text-sm mb-2 block">Technical Proficiency</span>
        <h2 className="text-4xl font-bold mb-4">My <span className="text-gradient">Skills</span></h2>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {customSkills.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass p-8 rounded-3xl transition-transform hover:-translate-y-2 border border-slate-700/50 hover:border-blue-500/50"
          >
            <h3 className="text-2xl font-bold text-white mb-8 bg-slate-800/50 inline-block px-4 py-2 rounded-lg">{section.category}</h3>
            <div className="space-y-6">
              {section.items.map((skill, sIdx) => (
                <div key={sIdx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-sm text-purple-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full relative"
                    >
                      <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-md"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
