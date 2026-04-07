export default function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '3rem 0',
      borderTop: '1px solid var(--glass-border)',
      marginTop: 'auto',
      color: 'var(--text-secondary)'
    }}>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Manas. All rights reserved.</p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
          Crafted with Next.js, React, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}
