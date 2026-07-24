import { motion } from 'framer-motion';
import { Briefcase, Play, Images, TrendingUp, AlertCircle, CheckCircle, Camera } from 'lucide-react';

const experiences = [
  {
    role: "Social Media",
    company: "Grupo Maia Growth",
    period: "Mar 2026 - Ago 2026",
    description: "Planejamento e criação de conteúdos para Instagram, elaboração de roteiros, cronogramas editoriais e pesquisa de tendências.",
    disclaimer: "Atuação estratégica: Foco na criação de scripts, textos e planejamento. (A captação e edição de vídeo destes projetos foram realizadas por terceiros da equipe).",
    disclaimerType: "alert",
    projects: [
      {
        client: "Cliente: Hudnara Apolinário",
        links: [
          { title: "Reel Estratégico", url: "https://www.instagram.com/reel/DbJgWG5O7Dj/?igsh=c3R1c29ubmQ2amF5", type: "video" },
          { title: "Reel (Alta Visualização)", url: "https://www.instagram.com/reel/DXIDeWXEXg-/?igsh=Z29jZnV2eDN6aDM=", type: "trending" },
          { title: "Script Carrossel 1", url: "https://www.instagram.com/p/Da04UJBHGkP/?igsh=MXhubDJja3U0aW90dg==", type: "carousel" },
          { title: "Script Carrossel 2", url: "https://www.instagram.com/p/DZszaPJHPWW/?igsh=MTVvOHk2d2R1bjhtaw==", type: "carousel" }
        ]
      },
      {
        client: "Cliente: Frederico Fernandes",
        links: [
          { title: "Post / Carrossel 1", url: "https://www.instagram.com/p/DZx8yunD77h/?igsh=MWt5ODVnanRoNXl5aw==", type: "carousel" },
          { title: "Post / Carrossel 2", url: "https://www.instagram.com/p/DV1msQ1ESNN/?igsh=MXB6NXR1Y21sa2RyaA==", type: "carousel" }
        ]
      },
      {
        client: "Cliente: Lylian Oliveira",
        links: [
          { title: "Post / Carrossel 1", url: "https://www.instagram.com/p/DavwPtbnSPD/?igsh=M3d6NGYzN2pqOWh0", type: "carousel" },
          { title: "Post / Carrossel 2", url: "https://www.instagram.com/p/DZ8OyhuwRkv/?igsh=MTcybmc3a3E0dWY5MQ==", type: "carousel" },
          { title: "Reel", url: "https://www.instagram.com/reel/Da3dTC6Jx0h/?igsh=MWhjbTRpOGkzdjRjaw==", type: "video" }
        ]
      }
    ]
  },
  {
    role: "Social Media",
    company: "Escritório do Corretor Ricardo Lopes",
    period: "Jul 2025 - Fev 2026",
    description: "Acompanhamento da rotina do corretor, roteirização e produção de conteúdos focados no mercado imobiliário.",
    disclaimer: "Trabalho 360º: Responsável por todo o processo de captação de imagem, edição de vídeo, criação de scripts e postagem.",
    disclaimerType: "success",
    projects: [
      {
        client: "Cases de Sucesso",
        links: [
          { title: "Reel Imobiliário 1", url: "https://www.instagram.com/reel/DTK-buPAFCp/?igsh=bXBkaGF5eTcyb2hy", type: "video" },
          { title: "Reel Imobiliário 2", url: "https://www.instagram.com/reel/DTiO8XejRvc/?igsh=dmNjZDdtaG9sN2p4", type: "video" }
        ]
      }
    ]
  },
  {
    role: "Social Media",
    company: "Gestão politica (Vereador Mirim)",
    period: "Fev 2025 - Dez 2025",
    description: "Criação de publicações, divulgação de agendas, organização de materiais e acompanhamento de engajamento da campanha.",
    disclaimer: "Trabalho 360º: Responsável por todo o processo de captação de imagem, edição de vídeo, criação de scripts e postagem.",
    disclaimerType: "success",
    projects: [
      {
        client: "Trabalhos da Campanha",
        links: [
          { title: "Reel Campanha 1", url: "https://www.instagram.com/reel/DQCjR5uDYYp/?igsh=MXY2NHN5YnV6a254Yg==", type: "video" },
          { title: "Reel Campanha 2", url: "https://www.instagram.com/reel/DJhpkt3yJzr/?igsh=ZnQxZ3Zka2M3bXNn", type: "video" },
          { title: "Reel Campanha 3", url: "https://www.instagram.com/reel/DI1SZn0MMLM/?igsh=MWdqMzAyOHQ0M3Y2YQ==", type: "video" }
        ]
      }
    ]
  }
];

export default function Experience() {
  return (
    <section className="py-20 text-zinc-50 px-6">
      <div className="max-w-5xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <Briefcase className="text-pink-500" size={32} />
          <h2 className="text-3xl md:text-4xl font-bold">Experiência Profissional</h2>
        </motion.div>

        <div className="flex flex-col gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-2xl hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-zinc-100">{exp.role}</h3>
                  <p className="text-pink-400 font-medium text-lg">{exp.company}</p>
                </div>
                <span className="text-sm font-medium text-zinc-400 bg-zinc-950 px-4 py-2 rounded-full border border-zinc-800 self-start">
                  {exp.period}
                </span>
              </div>
              <p className="text-zinc-300 leading-relaxed mb-6">
                {exp.description}
              </p>

              {exp.disclaimer && (
                <div className={`flex items-start gap-3 mb-6 p-4 rounded-xl border ${exp.disclaimerType === 'alert' ? 'bg-orange-500/10 border-orange-500/20 text-orange-200' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200'}`}>
                  {exp.disclaimerType === 'alert' ? (
                    <AlertCircle size={20} className="text-orange-400 mt-0.5 shrink-0" />
                  ) : (
                    <CheckCircle size={20} className="text-emerald-400 mt-0.5 shrink-0" />
                  )}
                  <span className="text-sm font-medium leading-relaxed">{exp.disclaimer}</span>
                </div>
              )}

              {exp.projects && (
                <div className="border-t border-zinc-800 pt-6 flex flex-col gap-6">
                  {exp.projects.map((proj, pIndex) => (
                    <div key={pIndex}>
                      <h4 className="text-zinc-400 text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Camera size={16} />
                        {proj.client}
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {proj.links.map((link, lIndex) => (
                          <a 
                            key={lIndex}
                            href={link.url} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-sm text-zinc-200 px-4 py-2.5 rounded-lg transition-all border border-zinc-800 hover:border-pink-500/50 hover:-translate-y-0.5 shadow-sm"
                          >
                            {link.type === 'video' && <Play size={16} className="text-violet-400" />}
                            {link.type === 'carousel' && <Images size={16} className="text-pink-400" />}
                            {link.type === 'trending' && <TrendingUp size={16} className="text-orange-400" />}
                            {link.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}