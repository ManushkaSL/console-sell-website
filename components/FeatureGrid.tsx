
import React from 'react';

const features = [
  {
    icon: 'fa-solid fa-wind',
    title: 'Haptic Feedback',
    desc: 'Feel responsive vibrations that can simulate everything from environments to the recoil of different weapons.'
  },
  {
    icon: 'fa-solid fa-crosshairs',
    title: 'Adaptive Triggers',
    desc: 'Experience varying levels of force and tension as you interact with your in-game gear and environments.'
  },
  {
    icon: 'fa-solid fa-microphone',
    title: 'Built-in Mic & Jack',
    desc: 'Chat with friends online using the built-in microphone or by connecting a headset to the 3.5mm jack.'
  },
  {
    icon: 'fa-solid fa-battery-three-quarters',
    title: 'Fast Charging',
    desc: 'Stay in the game longer with high-capacity battery life and USB Type-C fast charging capabilities.'
  }
];

const FeatureGrid: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-zinc-900">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase italic">Technical <span className="text-blue-500">Mastery.</span></h2>
          <p className="text-zinc-500 max-w-lg">Engineered to bring your virtual worlds to life through touch, sound, and precision.</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-black text-zinc-900 leading-none select-none">DUALSENSE</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, idx) => (
          <div key={idx} className="group p-8 rounded-3xl glass transition-all hover:border-blue-500/30 hover:bg-blue-500/[0.02]">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
              <i className={`${f.icon} text-xl text-zinc-400 group-hover:text-white transition-colors`}></i>
            </div>
            <h3 className="text-xl font-bold mb-3 tracking-tight">{f.title}</h3>
            <p className="text-zinc-400 text-sm leading-relaxed font-light">
              {f.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
