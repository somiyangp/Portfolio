import React from "react";
import { motion } from "motion/react";
import { Typewriter } from './components/Typewriter';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Terminal, 
  Shield, 
  Cpu, 
  Cloud, 
  Layers,
  ChevronRight
} from "lucide-react";
import { CV_DATA } from "./constants";

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="font-serif italic text-4xl md:text-5xl mb-2"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <p className="label-caps">{subtitle}</p>
    )}
  </div>
);

const SkillBadge = ({ skill }: { skill: string; key?: React.Key }) => (
  <span className="px-2 py-1 text-xs font-mono border border-line rounded hover:bg-ink hover:text-bg transition-colors cursor-default">
    {skill}
  </span>
);

const PROFILE_PHOTO_URL = "img/profile.png";

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Header / Hero */}
      <header className="border-b border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-8 p-8 md:p-16 grid-line-v">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tighter mb-6">
                {CV_DATA.name}
              </h1>
              <div className="flex flex-wrap gap-4 items-center mb-8">
                <span className="inline-block px-4 py-2 bg-ink text-bg text-lg md:text-2xl font-mono tracking-tight rounded-sm">
                  <Typewriter 
                    text={CV_DATA.title}
                    speed={150}
                    className="text-2xl md:text-3xl text-white font-bold tracking-tight"
                  />
                </span>
                <div className="flex items-center gap-2 text-sm opacity-60">
                  <MapPin size={14} />
                  <span>{CV_DATA.location}</span>
                </div>
              </div>
              <p className="text-lg md:text-xl leading-relaxed max-w-2xl opacity-80">
                {CV_DATA.summary}
              </p>
            </motion.div>
          </div>
          
          <div className="md:col-span-4 p-8 md:p-16 flex flex-col justify-between bg-white/30">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-12"
            >
              <div className="relative inline-block">
                <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border border-ink/10 shadow-2xl relative z-10 bg-accent/5 p-4">
                  <img 
                    src={PROFILE_PHOTO_URL} 
                    alt={CV_DATA.name}
                    className="w-full h-full object-contain scale-150"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      img.src = `backgroundColor=b6e3f4`;
                    }}
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-0 animate-pulse" />
              </div>
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="label-caps">Contact</p>
                <a href={`mailto:${CV_DATA.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Mail size={16} />
                  <span className="data-value">{CV_DATA.email}</span>
                </a>
              </div>
              <div className="space-y-1">
                <p className="label-caps">Social</p>
                <div className="flex gap-4">
                  <a href={CV_DATA.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                    <Linkedin size={20} />
                  </a>
                  <a href={CV_DATA.links.github} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
            </motion.div>
            
            <div className="pt-8 border-t border-line mt-8 md:mt-0">
              <p className="text-xs opacity-50 font-mono">
                AVAILABLE FOR INTERVIEWS IMMEDIATELY<br />
                ON-SITE, HYBRID, OR REMOTE — GERMANY
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Skills Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 border-b border-line">
          <div className="md:col-span-4 p-8 md:p-16 grid-line-v bg-white/10">
            <SectionHeader title="Technical Skills" subtitle="Core Competencies" />
          </div>
          <div className="md:col-span-8 p-8 md:p-16 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
            {CV_DATA.skills.map((cat, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-2 mb-4">
                  {cat.category === "Core" && <Cpu size={18} className="text-accent" />}
                  {cat.category === "Resilience" && <Shield size={18} className="text-accent" />}
                  {cat.category === "Async & Streaming" && <Layers size={18} className="text-accent" />}
                  {cat.category === "Cloud & DevOps" && <Cloud size={18} className="text-accent" />}
                  {cat.category === "Security" && <Shield size={18} className="text-accent" />}
                  <h4 className="font-serif italic text-xl">{cat.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <SkillBadge key={i} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 border-b border-line">
          <div className="md:col-span-4 p-8 md:p-16 grid-line-v bg-white/10">
            <SectionHeader title="Experience" subtitle="Professional Journey" />
          </div>
          <div className="md:col-span-8 p-8 md:p-16">
            {CV_DATA.experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <span className="data-value text-sm opacity-60">{exp.period}</span>
                  </div>
                  <p className="text-accent font-semibold mb-6 flex items-center gap-2">
                    {exp.company} <span className="opacity-30">|</span> <span className="text-xs font-normal text-ink opacity-60">{exp.location}</span>
                  </p>
                  <ul className="space-y-4">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-4 group">
                        <ChevronRight size={16} className="mt-1 text-accent shrink-0 group-hover:translate-x-1 transition-transform" />
                        <span className="opacity-80 leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 border-b border-line">
          <div className="md:col-span-4 p-8 md:p-16 grid-line-v bg-white/10">
            <SectionHeader title="Key Projects" subtitle="Technical Deep Dives" />
          </div>
          <div className="md:col-span-8 p-8 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {CV_DATA.projects.map((project, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 bg-white/50 border border-line rounded-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold leading-tight">{project.title}</h3>
                    <span className="data-value text-xs opacity-50">{project.period}</span>
                  </div>
                  <p className="text-sm opacity-70 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, i) => (
                      <SkillBadge key={i} skill={t} />
                    ))}
                  </div>
                </div>
                {project.result && (
                  <div className="pt-4 border-t border-line">
                    <p className="label-caps mb-1">Result</p>
                    <p className="text-sm font-mono text-accent">{project.result}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Certs */}
        <section className="grid grid-cols-1 md:grid-cols-12 border-b border-line">
          <div className="md:col-span-4 p-8 md:p-16 grid-line-v bg-white/10">
            <SectionHeader title="Education" subtitle="Academic Background" />
          </div>
          <div className="md:col-span-8 p-8 md:p-16 space-y-12">
            <div className="grid grid-cols-1 gap-8">
              {CV_DATA.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                  <div>
                    <h4 className="text-xl font-bold">{edu.degree}</h4>
                    <p className="opacity-60">{edu.institution}</p>
                    {edu.details && <p className="text-sm mt-2 opacity-50 italic">{edu.details}</p>}
                  </div>
                  <span className="data-value text-sm opacity-50">{edu.year}</span>
                </div>
              ))}
            </div>
            
            <div className="pt-12 border-t border-line">
              <SectionHeader title="Certifications" subtitle="Continuous Learning" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {CV_DATA.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0 group-hover:scale-150 transition-transform" />
                    <div>
                      <p className="text-sm font-medium">{cert.name}</p>
                      {(cert.year || cert.validity) && (
                        <p className="data-value text-[10px] opacity-40 uppercase">
                          {cert.year ? `Obtained: ${cert.year}` : `Valid until: ${cert.validity}`}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="p-16 text-center opacity-40">
        <p className="text-xs font-mono uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} {CV_DATA.name} — Built with Precision
        </p>
      </footer>
    </div>
  );
}
