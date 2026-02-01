import React from 'react';
import { ControllerColor } from '../types';

interface HeroProps {
  onColorChange: (color: ControllerColor) => void;
  currentColor: ControllerColor;
  scrollValue: number;
}

const Hero: React.FC<HeroProps> = ({ scrollValue }) => {
  // Calculate zoom and opacity based on scroll
  const progress = Math.min(Math.max(scrollValue, 0) / 800, 1);
  const scale = 1 + progress * 3;
  const opacity = Math.max(1 - progress * 1.2, 0);
  const blur = progress * 10;

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at center, #0a0a1a 0%, #000000 100%)',
      }}
    >
      {/* Animated Gradient Orbs Background - Blue Tones */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5 * opacity,
          filter: 'blur(100px)',
          pointerEvents: 'none',
          transition: 'opacity 0.1s linear',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 40, 80, 0.4) 0%, transparent 70%)',
            animation: 'float 8s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(30, 90, 180, 0.3) 0%, transparent 70%)',
            animation: 'float 10s ease-in-out infinite reverse',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100, 150, 255, 0.25) 0%, transparent 70%)',
            animation: 'pulse 6s ease-in-out infinite',
          }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
        linear-gradient(rgba(59, 130, 246, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(59, 130, 246, 0.04) 1px, transparent 1px)
      `,
          backgroundSize: '50px 50px',
          opacity: 0.5 * opacity,
          pointerEvents: 'none',
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Vertical Glowing Lines - Black to Blue to White Gradient (5 variants) */}

      {/* Line 1: Pure Black (#000000) */}
      <div
        style={{
          position: 'absolute',
          left: '15%',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.9) 50%, transparent 100%)',
          boxShadow: '0 0 15px rgba(0, 0, 0, 0.9), 0 0 30px rgba(0, 0, 0, 0.6)',
          opacity: opacity * 0.8,
          animation: 'glow1 3s ease-in-out infinite',
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Line 2: Dark Blue (#001a4d) */}
      <div
        style={{
          position: 'absolute',
          left: '32.5%',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 26, 77, 0.95) 50%, transparent 100%)',
          boxShadow: '0 0 20px rgba(0, 40, 100, 0.9), 0 0 40px rgba(0, 40, 100, 0.6)',
          opacity: opacity * 0.85,
          animation: 'glow2 4s ease-in-out infinite',
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Line 3: Medium Blue (#3b82f6) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(59, 130, 246, 1) 50%, transparent 100%)',
          boxShadow: '0 0 30px rgba(59, 130, 246, 1), 0 0 60px rgba(59, 130, 246, 0.7)',
          opacity: opacity * 1,
          animation: 'glow1 3.5s ease-in-out infinite',
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Line 4: Light Blue (#93c5fd) */}
      <div
        style={{
          position: 'absolute',
          right: '32.5%',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(147, 197, 253, 1) 50%, transparent 100%)',
          boxShadow: '0 0 35px rgba(147, 197, 253, 1), 0 0 70px rgba(147, 197, 253, 0.8)',
          opacity: opacity * 0.95,
          animation: 'glow2 4.5s ease-in-out infinite',
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Line 5: Pure White (#ffffff) */}
      <div
        style={{
          position: 'absolute',
          right: '15%',
          top: 0,
          bottom: 0,
          width: '2px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(255, 255, 255, 1) 50%, transparent 100%)',
          boxShadow: '0 0 40px rgba(255, 255, 255, 1), 0 0 80px rgba(255, 255, 255, 0.9)',
          opacity: opacity * 1,
          animation: 'glow1 5s ease-in-out infinite',
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Scanline Effect */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(59, 130, 246, 0.015) 2px, rgba(59, 130, 246, 0.015) 4px)',
          pointerEvents: 'none',
          opacity: 0.4 * opacity,
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* Text Container with Zoom Effect */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale})`,
          opacity: opacity,
          filter: `blur(${blur}px)`,
          transition: 'transform 0.05s linear, opacity 0.05s linear, filter 0.05s linear',
        }}
      >
        {/* Top Row: AWAKEN | YOUR */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            gap: '40px',
            marginBottom: '60px',
          }}
        >
          <div
            style={{
              position: 'relative',
              animation: 'slideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) backwards',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(4rem, 18vw, 12rem)',
                fontWeight: 900,
                fontFamily: '"Exo 2", "Arial Black", sans-serif',
                letterSpacing: '-4px',
                lineHeight: 0.7,
                color: 'white',
                margin: 0,
                textShadow: `
            0 0 20px rgba(59, 130, 246, 0.9),
            0 0 40px rgba(59, 130, 246, 0.7),
            0 0 60px rgba(59, 130, 246, 0.5),
            0 10px 30px rgba(0, 0, 0, 0.9)
          `,
                filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.6))',
                position: 'relative',
              }}
            >
              AWAKEN
              {/* Glitch effect layers - Blue tones */}
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  color: '#93c5fd',
                  opacity: 0.6,
                  animation: 'glitch1 2s infinite',
                  clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
                }}
              >
                AWAKEN
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  color: '#001a4d',
                  opacity: 0.6,
                  animation: 'glitch2 2.5s infinite',
                  clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
                }}
              >
                AWAKEN
              </span>
            </h2>
          </div>

          <div
            style={{
              position: 'relative',
              animation: 'slideInRight 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(4rem, 18vw, 12rem)',
                fontWeight: 900,
                fontFamily: '"Exo 2", "Arial Black", sans-serif',
                letterSpacing: '-4px',
                lineHeight: 0.7,
                color: 'transparent',
                WebkitTextStroke: '3px rgba(147, 197, 253, 0.4)',
                margin: 0,
                filter: 'drop-shadow(0 0 25px rgba(59, 130, 246, 0.7))',
                position: 'relative',
              }}
            >
              YOUR
            </h2>
          </div>
        </div>

        {/* Bottom Row: INNER | PLAYER */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            gap: '40px',
          }}
        >
          <div
            style={{
              position: 'relative',
              animation: 'slideInLeft 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(4rem, 18vw, 12rem)',
                fontWeight: 900,
                fontFamily: '"Exo 2", "Arial Black", sans-serif',
                letterSpacing: '-4px',
                lineHeight: 0.7,
                color: 'transparent',
                WebkitTextStroke: '3px rgba(147, 197, 253, 0.4)',
                margin: 0,
                filter: 'drop-shadow(0 0 25px rgba(59, 130, 246, 0.7))',
              }}
            >
              INNER
            </h2>
          </div>

          <div
            style={{
              position: 'relative',
              animation: 'slideInRight 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(4rem, 18vw, 12rem)',
                fontWeight: 900,
                fontFamily: '"Exo 2", "Arial Black", sans-serif',
                letterSpacing: '-4px',
                lineHeight: 0.7,
                color: 'white',
                margin: 0,
                textShadow: `
            0 0 20px rgba(59, 130, 246, 0.9),
            0 0 40px rgba(59, 130, 246, 0.7),
            0 0 60px rgba(59, 130, 246, 0.5),
            0 10px 30px rgba(0, 0, 0, 0.9)
          `,
                filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.6))',
                position: 'relative',
              }}
            >
              PLAYER
              {/* Glitch effect layers - Blue tones */}
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  color: '#93c5fd',
                  opacity: 0.6,
                  animation: 'glitch1 3s infinite',
                  clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
                }}
              >
                PLAYER
              </span>
              <span
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  color: '#001a4d',
                  opacity: 0.6,
                  animation: 'glitch2 3.5s infinite',
                  clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
                }}
              >
                PLAYER
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Decorative Corner Elements - Blue gradient */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          width: '100px',
          height: '100px',
          borderTop: '3px solid rgba(59, 130, 246, 0.5)',
          borderLeft: '3px solid rgba(59, 130, 246, 0.5)',
          animation: 'fadeIn 1s ease-out 0.5s backwards',
          opacity: opacity,
          transition: 'opacity 0.1s linear',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          width: '100px',
          height: '100px',
          borderTop: '3px solid rgba(147, 197, 253, 0.6)',
          borderRight: '3px solid rgba(147, 197, 253, 0.6)',
          animation: 'fadeIn 1s ease-out 0.6s backwards',
          opacity: opacity,
          transition: 'opacity 0.1s linear',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          width: '100px',
          height: '100px',
          borderBottom: '3px solid rgba(0, 26, 77, 0.6)',
          borderLeft: '3px solid rgba(0, 26, 77, 0.6)',
          animation: 'fadeIn 1s ease-out 0.7s backwards',
          opacity: opacity,
          transition: 'opacity 0.1s linear',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          width: '100px',
          height: '100px',
          borderBottom: '3px solid rgba(255, 255, 255, 0.5)',
          borderRight: '3px solid rgba(255, 255, 255, 0.5)',
          animation: 'fadeIn 1s ease-out 0.8s backwards',
          opacity: opacity,
          transition: 'opacity 0.1s linear',
        }}
      />

      {/* CSS Animations */}
      <style>
        {`
      @keyframes float {
        0%, 100% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(30px, -30px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
      }

      @keyframes pulse {
        0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.25; }
        50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.45; }
      }

      @keyframes slideInLeft {
        from {
          transform: translateX(-100px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }

      @keyframes slideInRight {
        from {
          transform: translateX(100px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }

      @keyframes glitch1 {
        0%, 90%, 100% { transform: translate(0); }
        91% { transform: translate(-2px, -2px); }
        92% { transform: translate(2px, 2px); }
        93% { transform: translate(-2px, 2px); }
        94% { transform: translate(2px, -2px); }
      }

      @keyframes glitch2 {
        0%, 85%, 100% { transform: translate(0); }
        86% { transform: translate(3px, 3px); }
        87% { transform: translate(-3px, -3px); }
        88% { transform: translate(3px, -3px); }
        89% { transform: translate(-3px, 3px); }
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes glow1 {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 1; }
      }

      @keyframes glow2 {
        0%, 100% { opacity: 0.4; }
        50% { opacity: 0.95; }
      }
    `}
      </style>
    </section>
  );
};

export default Hero;