
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-zinc-800 rounded flex items-center justify-center">
                <i className="fa-brands fa-playstation text-zinc-400"></i>
              </div>
              <span className="font-bold tracking-tighter text-lg uppercase">Sony Interactive</span>
            </div>
            <p className="text-zinc-500 max-w-sm text-sm">
              Push the boundaries of play with the DualSense™ wireless controller. Designed to deliver immersive physical feedback and more.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-zinc-200">Products</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-white transition-colors">PS5 Console</a></li>
              <li><a href="#" className="hover:text-white transition-colors">DualSense Edge</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pulse 3D Headset</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-zinc-200">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-zinc-900 text-xs text-zinc-600 font-medium">
          <p>© 2024 Sony Interactive Entertainment LLC. "PlayStation", "PS5" and "DualSense" are registered trademarks.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
