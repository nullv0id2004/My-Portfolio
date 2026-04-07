'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="glass-panel"
      style={{
        position: 'fixed',
        top: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 4rem)',
        maxWidth: '1200px',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 50,
      }}
    >
      <Link href="/">
        <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
          Manas<span className="text-accent">.dev</span>
        </span>
      </Link>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link href="#skills" className="text-secondary" style={{ fontWeight: 500 }}>
          Skills
        </Link>
        <Link href="#projects" className="text-secondary" style={{ fontWeight: 500 }}>
          Projects
        </Link>
        <Link href="https://github.com/manas" target="_blank" className="btn-primary">
          GitHub
        </Link>
      </div>
    </motion.nav>
  );
}
