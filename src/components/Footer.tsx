import React from 'react';
import { Swords, Shield, Heart, Radio, Rocket } from 'lucide-react';

interface FooterProps {
  onOpenDeployModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDeployModal }) => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 text-neutral-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-950/50">
                <Swords className="w-5 h-5 transform -rotate-45" />
              </div>
              <span className="font-black text-xl tracking-wider text-white font-mono">
                HEADSTEEL S3
              </span>
            </div>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              The premier Minecraft hardcore tournament and UHC event. Featuring Squad registrations, Solo queues, Media Partner SK Solo G, and Discord verification.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Tournament Home</a></li>
              <li><a href="#teams" className="hover:text-emerald-400 transition-colors">Registered Teams & Solo</a></li>
              <li><a href="#media" className="hover:text-purple-400 transition-colors">Media Partner SK Solo G</a></li>
              <li><a href="#rules" className="hover:text-emerald-400 transition-colors">Rules & Schedule</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Hosting & Deployment</h4>
            <ul className="space-y-3 text-xs">
              <li>
                <button
                  onClick={onOpenDeployModal}
                  className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold"
                >
                  <Rocket className="w-3.5 h-3.5" /> Deploy to Vercel
                </button>
              </li>
              <li className="text-neutral-500">Optimized for Vercel Edge Network</li>
              <li className="text-neutral-500">Discord Auth Integration</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © 2026 Headsteel Event Committee. All rights reserved. Minecraft is a trademark of Mojang Synergies.
          </div>
          <div className="flex items-center gap-2">
            <span>Powered by Vercel & React</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
