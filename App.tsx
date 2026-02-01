
import React, { useState, Suspense, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scene from './components/Scene';

const App: React.FC = () => {
  const [activeColor] = useState<'white' | 'midnight' | 'cosmic'>('white');
  const [virtualScroll, setVirtualScroll] = useState(0);
  const [smoothScroll, setSmoothScroll] = useState(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      setVirtualScroll(prev => {
        const next = prev + e.deltaY;
        return Math.max(0, Math.min(next, 2000)); // Clamp scroll range
      });
    };
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // Smooth out the scroll value
  useEffect(() => {
    let animationFrame: number;
    const animate = () => {
      setSmoothScroll(prev => {
        const diff = virtualScroll - prev;
        if (Math.abs(diff) < 0.1) return virtualScroll;
        return prev + diff * 0.08; // Lerp factor for smoothness
      });
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [virtualScroll]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#020202] text-white selection:bg-blue-600">

      {/* LAYER 0: Background & Vertical Light Axis */}
      <div className="fixed inset-0 z-0 flex justify-center pointer-events-none overflow-hidden">
        {/* Broad Ambient Blue Glow */}
        <div
          className="absolute inset-0 w-full h-full opacity-30"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
            filter: 'blur(100px)'
          }}
        ></div>

        {/* Sharp White Light Line (From Sketch) */}
        <div className="relative h-full w-[1px] bg-white/20">
          <div className="absolute inset-0 w-full h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8),0_0_30px_rgba(59,130,246,0.4)]"></div>
          {/* Top/Bottom Fade for the line */}
          <div className="absolute top-0 left-[-10px] right-[-10px] h-32 bg-gradient-to-b from-[#020202] to-transparent"></div>
          <div className="absolute bottom-0 left-[-10px] right-[-10px] h-32 bg-gradient-to-t from-[#020202] to-transparent"></div>
        </div>
      </div>

      {/* LAYER 10: Massive Typography (Behind Controller) */}
      <div className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none">
        <Hero
          onColorChange={() => { }}
          currentColor={activeColor}
          scrollValue={smoothScroll}
        />
      </div>

      {/* LAYER 20: 3D Scene (In Front of Text) */}
      <div className="fixed inset-0 z-20 h-screen w-full pointer-events-none">
        <Suspense fallback={null}>
          <Scene color={activeColor} scrollValue={smoothScroll} />
        </Suspense>
      </div>

      {/* LAYER 30: UI Elements */}
      <div className="relative z-30 w-full h-full pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar />
        </div>
      </div>

      {/* Aesthetic Top Border */}
      <div className="fixed top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-50"></div>
    </div>
  );
};

export default App;
