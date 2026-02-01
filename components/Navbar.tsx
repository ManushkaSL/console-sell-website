import React from 'react';

const Navbar: React.FC = () => {
  const navItems = ['Experience', 'Features', 'Gallery', 'Specs', 'Buy Now'];

  return (
    <nav
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        padding: '8px 16px',
        borderRadius: '12px',
        background: 'rgba(255, 255, 255, 0.01)',
        backdropFilter: 'blur(20px) saturate(180%)',
        pointerEvents: 'auto',
      }}
    >
      <div style={{ display: 'flex', gap: '8px' }}>
        {navItems.map((item, index) => (
          <button
            key={item}
            style={{
              padding: '10px 20px',
              border: 'none',
              background: 'transparent',
              color: index === 0 ? 'white' : 'rgba(255, 255, 255, 0.4)',
              fontSize: '9.5px',
              fontFamily: '"Exo 2", sans-serif',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.4em',
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              borderRadius: '8px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => {
              const target = e.currentTarget;
              target.style.color = 'white';
              target.style.background = 'rgba(255, 255, 255, 0.04)';
            }}
            onMouseLeave={(e) => {
              const target = e.currentTarget;
              if (index !== 0) {
                target.style.color = 'rgba(255, 255, 255, 0.4)';
                target.style.background = 'transparent';
              }
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Vertical Divider */}
      <div
        style={{
          width: '1px',
          height: '16px',
          background: 'rgba(255, 255, 255, 0.08)',
          margin: '0 20px'
        }}
      />

      <div
        style={{
          fontSize: '9px',
          fontWeight: 900,
          color: '#3b82f6',
          textTransform: 'uppercase',
          letterSpacing: '0.5em',
          opacity: 0.9,
          whiteSpace: 'nowrap'
        }}
      >
        Premium Interactive Experience
      </div>
    </nav>
  );
};

export default Navbar;
