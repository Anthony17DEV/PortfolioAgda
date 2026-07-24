import { motion } from 'framer-motion';
import { Sparkles, Video, PenTool, Calendar, TrendingUp, MessageSquare } from 'lucide-react';

const skills = [
  { 
    name: "Design & Artes", 
    description: "Criação e adaptação ágil de artes para redes sociais utilizando o Canva Pro.",
    icon: <PenTool size={28} className="text-pink-500" /> 
  },
  { 
    name: "Edição de Vídeo (Básica)", 
    description: "Domínio do CapCut para cortes dinâmicos, inserção de legendas e ajustes para Reels e TikTok.",
    icon: <Video size={28} className="text-violet-500" /> 
  },
  { 
    name: "Copywriting", 
    description: "Redação estratégica de legendas e textos persuasivos focados no engajamento do Instagram.",
    icon: <MessageSquare size={28} className="text-pink-500" /> 
  },
  { 
    name: "Roteiros & Direcionamento", 
    description: "Criação de roteiros estruturados para vídeos e direcionamento criativo durante as gravações.",
    icon: <Sparkles size={28} className="text-violet-500" /> 
  },
  { 
    name: "Estratégia & Planejamento", 
    description: "Organização de cronogramas editoriais e planejamento intencional de sequências de stories.",
    icon: <Calendar size={28} className="text-pink-500" /> 
  },
  { 
    name: "Pesquisa & Curadoria", 
    description: "Busca constante por tendências, áudios em alta e referências para manter a marca atualizada.",
    icon: <TrendingUp size={28} className="text-violet-500" /> 
  }
];

export default function Skills() {
  return (
    <section className="py-20 text-zinc-50 px-6 border-t border-zinc-800">
      <div className="max-w-5xl mx-auto text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Habilidades & Ferramentas</h2>
          <p className="text-zinc-400 text-lg">Tudo o que eu domino para entregar resultados nas redes sociais.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col text-left bg-zinc-950 border border-zinc-800 p-6 rounded-2xl hover:border-pink-500/50 transition-all hover:-translate-y-1 shadow-lg shadow-black/50"
            >
              <div className="p-3 bg-zinc-900 rounded-xl w-fit mb-4">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-100 mb-2">{skill.name}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}