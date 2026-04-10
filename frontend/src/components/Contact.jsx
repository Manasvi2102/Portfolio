import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Loader2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, message: '', type: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, message: '', type: '' });

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setStatus({ submitting: false, message: 'Message sent successfully!', type: 'success' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ submitting: false, message: data.error || 'Something went wrong', type: 'error' });
      }
    } catch (error) {
      setStatus({ submitting: false, message: 'Failed to connect to server', type: 'error' });
    }
  };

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

      <div className="grid lg:grid-cols-5 gap-12 glass rounded-3xl p-8 md:p-12 border border-slate-700/50 shadow-2xl">
        
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">Let's talk!</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Whether you have a question, want to start a project, or just want to connect regarding Full Stack opportunities—don't hesitate to reach out to me.</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-slate-800/80 rounded-xl flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all shadow-md">
                <Mail size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-slate-400">Email</p>
                <p className="text-white font-medium truncate">jetavatmanasvi@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-slate-800/80 rounded-xl flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-md">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Phone</p>
                <p className="text-white font-medium">8849373461</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-slate-800/80 rounded-xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-md">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Location</p>
                <p className="text-white font-medium">Gandhinagar, Gujarat</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2 flex flex-col">
              <label htmlFor="name" className="text-sm font-medium text-slate-300">Your Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors shadow-inner"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2 flex flex-col">
              <label htmlFor="email" className="text-sm font-medium text-slate-300">Your Email</label>
              <input 
                type="email" 
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors shadow-inner"
                placeholder="john@example.com"
              />
            </div>
          </div>
          
          <div className="space-y-2 flex flex-col">
            <label htmlFor="message" className="text-sm font-medium text-slate-300">Your Message</label>
            <textarea 
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none shadow-inner"
              placeholder="How can I help you?"
            ></textarea>
          </div>

          {status.message && (
             <div className={`p-4 rounded-xl text-sm font-medium ${status.type === 'success' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}>
               {status.message}
             </div>
          )}

          <button 
            type="submit"
            disabled={status.submitting}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wider text-sm"
          >
            {status.submitting ? (
              <><Loader2 size={18} className="animate-spin" /> Sending...</>
            ) : (
              <><Send size={18} /> Send Message</>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
