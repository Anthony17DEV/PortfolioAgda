import { motion } from 'framer-motion';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import fotoAgda from '../assets/foto-agda.jpeg';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-zinc-50 p-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-full mb-8 text-sm text-zinc-400"
        >
          <MapPin size={16} className="text-pink-500" />
          <span>Mossoró/RN</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <img 
            src={fotoAgda} 
            alt="Foto de perfil de Ágda Lima" 
            className="w-48 h-48 object-cover rounded-full border-4 border-zinc-800 shadow-xl shadow-pink-500/10"
          />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
  Ágda <span className="text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-violet-500">Lima</span>
</h1>
        </motion.h1>

        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xl md:text-2xl text-zinc-400 mb-8 font-light"
        >
          Social Media | Criação de Conteúdo | Gestão de Instagram
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="max-w-2xl text-zinc-300 mb-10 text-lg leading-relaxed"
        >
          Profissional com experiência em Social Media, atuando no planejamento, criação e publicação de conteúdos para Instagram.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="https://wa.me/5584992346976" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            <MessageCircle size={20} />
            Chamar no WhatsApp
          </a>
          <a href="mailto:agdalima317@gmail.com" className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-6 py-3 rounded-lg font-medium transition-colors border border-zinc-700">
            <Mail size={20} />
            Enviar E-mail
          </a>
        </motion.div>

      </div>
    </section>
  );
}