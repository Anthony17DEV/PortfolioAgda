import { motion } from 'framer-motion';
import { Mail, Phone, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-zinc-900 text-center px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-6 mb-8"
        >
          <a href="mailto:agdalima317@gmail.com" className="flex items-center gap-2 text-zinc-400 hover:text-pink-500 transition-colors">
            <Mail size={20} />
            agdalima317@gmail.com
          </a>
          <a href="https://wa.me/5584992346976" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-zinc-400 hover:text-green-500 transition-colors">
            <Phone size={20} />
            (84) 99234-6976
          </a>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-zinc-600 text-sm flex items-center justify-center gap-1"
        >
          Feito por Anthony17Dev
        </motion.p>
      </div>
    </footer>
  );
}