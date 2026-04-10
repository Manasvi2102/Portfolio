import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <span className="text-purple-400 font-bold tracking-wider uppercase text-sm mb-2 block">Connect With Me</span>
        <h2 className="text-4xl font-bold mb-4">Get In <span className="text-gradient">Touch</span></h2>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
      </motion.div>

      <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-16 border border-slate-700/50 shadow-2xl">
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Let's talk!</h3>
            <p className="text-slate-400 text-base leading-relaxed max-w-xl mx-auto">
              Whether you have a question, want to start a project, or just want to connect regarding Full Stack opportunities—don't hesitate to reach out to me.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 pt-6">
            <div className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-md">
                <Mail size={24} />
              </div>
              <div className="overflow-hidden text-center">
                <p className="text-sm font-medium text-slate-400 mb-1">Email</p>
                <a href="mailto:jetavatmanasvi@gmail.com" className="text-white hover:text-purple-400 transition-colors font-medium break-all">jetavatmanasvi@gmail.com</a>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                <Phone size={24} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-400 mb-1">Phone</p>
                <a href="tel:8849373461" className="text-white hover:text-blue-400 transition-colors font-medium">8849373461</a>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 bg-slate-800/80 rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-md">
                <MapPin size={24} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-400 mb-1">Location</p>
                <p className="text-white font-medium">Gandhinagar, Gujarat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
