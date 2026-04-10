import { motion } from 'framer-motion';
import { Layers, Smartphone, Globe, PenTool, Database, Cpu } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Globe className="text-blue-400" size={40} />,
      title: 'Web Development',
      desc: 'Building responsive, fast, and highly interactive modern websites using React, Next.js, and Tailwind CSS. From landing pages to full-scale web applications.'
    },
    {
      icon: <Smartphone className="text-purple-400" size={40} />,
      title: 'Mobile-First Design',
      desc: 'Ensuring your website looks pixel-perfect and provides an intuitive user experience across all devices, from large desktop monitors to mobile phones.'
    },
    {
      icon: <Database className="text-emerald-400" size={40} />,
      title: 'Backend Architecture',
      desc: 'Designing scalable and secure REST API architectures and database models using Node.js, Express, and MongoDB. Focusing on performance and reliability.'
    },
    {
      icon: <Layers className="text-pink-400" size={40} />,
      title: 'Full-Stack Integration',
      desc: 'Seamlessly connecting beautiful frontends with powerful backends. Implementing reliable authentication, payment gateways, and third-party APIs.'
    },
    {
      icon: <PenTool className="text-cyan-400" size={40} />,
      title: 'UI/UX Enhancement',
      desc: 'Transforming legacy interfaces into sleek, modern, glassmorphism designs with dynamic micro-animations to significantly improve user engagement.'
    },
    {
      icon: <Cpu className="text-yellow-400" size={40} />,
      title: 'Performance Optimization',
      desc: 'Auditing and optimizing existing React applications to reduce load times, improve SEO scores, and optimize database querying.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section id="services" className="py-24 relative">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4">What I <span className="text-gradient">Do</span></h2>
        <div className="h-1 w-24 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full mb-6" />
        <p className="text-slate-400 max-w-2xl mx-auto">
          I provide a complete suite of development services designed to help businesses and individuals create a powerful online presence.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass p-8 rounded-3xl border border-slate-700/50 hover:border-pink-500/50 transition-all relative overflow-hidden group"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-800/50 rounded-full group-hover:bg-pink-500/10 transition-colors blur-xl" />
            
            <div className="mb-6 relative z-10 text-white">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{service.title}</h3>
            <p className="text-slate-400 leading-relaxed relative z-10">{service.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
