'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { ExternalLink, Code2, Database, BrainCircuit, Layout } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  link?: string;
};

const softwareProjects: Project[] = [
  {
    title: 'Solo Suite',
    description: 'A unified workspace for providers and clients to manage tasks, jobs, portfolios, invoices, and reviews. Features smart AI tools.',
    tech: ['Next.js', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/kashyap-d/Solo_Suite',
  },
  {
    title: 'ACM Manipal Chapter Portal',
    description: 'Official chapter website. As a backend engineer, I contributed to building the API architecture and data management.',
    tech: ['Backend Architecture', 'APIs', 'React'],
    link: 'https://manipal.acm.org/',
  }
];

const aiProjects: Project[] = [
  {
    title: 'Realtime Image Upscaling and Super-Resolution Model',
    description: 'An advanced computer vision project focusing on image sharpening using knowledge distillation techniques.',
    tech: ['Python', 'Deep Learning', 'Computer Vision'],
    github: 'https://github.com/nullv0id2004/Image_shapening_with_knowledege_distillation',
  },
  {
    title: 'Lung Cancer Risk Prediction',
    description: 'AI model designed to predict lung cancer risk factors based on patient data, helping in early detection.',
    tech: ['Python', 'Machine Learning', 'Data Analysis'],
    github: 'https://github.com/SouriRishik/Lung-Cancer-Risk-Prediction',
  },
  {
    title: 'MNIST Digit Recognition',
    description: 'Developed a Feedforward Neural Network (FNN) in TensorFlow/Keras with batch normalization, dropout, and L2 regularization.',
    tech: ['TensorFlow', 'Keras', 'Neural Networks'],
    github: 'https://github.com/SouriRishik/MNIST-Dataset-Prediction',
  }
];

const skills = [
  { name: 'Backend Engineering', icon: <Database size={24} />, description: 'Building scalable APIs and managing databases.' },
  { name: 'Artificial Intelligence', icon: <BrainCircuit size={24} />, description: 'Developing ML/DL models with TensorFlow & Keras.' },
  { name: 'Full Stack Web', icon: <Layout size={24} />, description: 'Creating interactive UIs with Next.js and React.' },
  { name: 'System Architecture', icon: <Code2 size={24} />, description: 'Designing distributed and maintainable systems.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 200, damping: 20 } }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
    <div className="animated-bg" />
    <motion.div 
      style={{ 
        scaleX, 
        position: 'fixed', 
        top: 0, left: 0, right: 0, height: '4px', 
        background: 'linear-gradient(to right, var(--text-accent), var(--accent-secondary))', 
        transformOrigin: '0%', zIndex: 100 
      }} 
    />
    <div style={{ paddingTop: '8rem' }}>
      {/* Hero Section */}
      <section className="container section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(14, 165, 233, 0.1)',
              color: 'var(--accent-primary)',
              marginBottom: '2rem',
              fontWeight: 600,
              fontSize: '0.875rem'
            }}
          >
            Available for new opportunities
          </motion.div>
          <h1 style={{ fontSize: '4rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            Building intelligent backend systems & <span className="text-gradient">powerful AI models.</span>
          </h1>
          <p className="text-secondary" style={{ fontSize: '1.25rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            I'm <strong style={{ color: 'var(--text-primary)' }}>Manas</strong>, a Full Stack and Backend Engineer specializing in scalable architectures, AI integrations, and responsive web experiences.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#projects" className="btn-primary">
              View Work
            </a>
            <a href="https://github.com/nullv0id2004" target="_blank" rel="noreferrer" className="btn-outline">
              <FaGithub size={20} />
              GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="container section">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title"
        >
          My Expertise
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}
        >
          {skills.map((skill, index) => (
            <motion.div key={index} variants={itemVariants} className="glass-panel glass-panel-hover" style={{ padding: '2rem' }}>
              <div style={{ color: 'var(--accent-primary)', marginBottom: '1.5rem' }}>
                {skill.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{skill.name}</h3>
              <p className="text-secondary" style={{ lineHeight: 1.6 }}>{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container section">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title"
          style={{ marginBottom: '1.5rem' }}
        >
          Software & Full Stack
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '4rem' }}
        >
          {softwareProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-panel glass-panel-hover"
              style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}
            >
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>{project.title}</h3>
              <p className="text-secondary" style={{ marginBottom: '2rem', flexGrow: 1, lineHeight: 1.6 }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} style={{
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-secondary)'
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }} className="text-accent">
                    <FaGithub size={18} /> Source Code
                  </a>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }} className="text-accent">
                    <ExternalLink size={18} /> Live Site
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title"
          style={{ marginBottom: '1.5rem' }}
        >
          AI/ML & Data Analytics
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}
        >
          {aiProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-panel glass-panel-hover"
              style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}
            >
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>{project.title}</h3>
              <p className="text-secondary" style={{ marginBottom: '2rem', flexGrow: 1, lineHeight: 1.6 }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} style={{
                    fontSize: '0.75rem',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-secondary)'
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }} className="text-accent">
                    <FaGithub size={18} /> Source Code
                  </a>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }} className="text-accent">
                    <ExternalLink size={18} /> Live Site
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
    </>
  );
}
