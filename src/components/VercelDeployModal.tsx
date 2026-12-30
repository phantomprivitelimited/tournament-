import React, { useState } from 'react';
import { X, Rocket, Copy, Check, Terminal, ExternalLink, ShieldCheck } from 'lucide-react';

interface VercelDeployModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VercelDeployModal: React.FC<VercelDeployModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const deploySteps = `1. Push your code to a GitHub repository.
2. Go to https://vercel.com/new and import your GitHub repository.
3. Vercel will automatically detect Vite + React.
4. Add Environment Variables if needed (e.g. GEMINI_API_KEY).
5. Click 'Deploy' and your Headsteel event portal is live!`;

  const handleCopy = () => {
    navigator.clipboard.writeText(deploySteps);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Rocket className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white uppercase tracking-wide">
                Host on Vercel
              </h2>
              <p className="text-xs text-neutral-400">Deploy your Headsteel event portal instantly</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps */}
        <div className="space-y-4 text-sm text-neutral-300">
          <div className="bg-neutral-900/80 p-5 rounded-2xl border border-neutral-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-neutral-400 border-b border-neutral-800 pb-2">
              <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                <Terminal className="w-4 h-4" /> Vercel Deployment Guide
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-sans"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Steps'}</span>
              </button>
            </div>

            <ol className="list-decimal list-inside space-y-2 text-neutral-300 leading-relaxed font-sans">
              <li>Push your project files to a GitHub repository.</li>
              <li>Visit <a href="https://vercel.com/new" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline inline-flex items-center gap-1">Vercel New Project <ExternalLink className="w-3 h-3" /></a>.</li>
              <li>Import your GitHub repository. Vercel auto-configures Vite build settings (`npm run build`).</li>
              <li>Click <strong>Deploy</strong> and enjoy lightning-fast edge hosting!</li>
            </ol>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-800/40 p-4 rounded-2xl flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="text-xs text-emerald-200">
              This application is fully optimized for static export and serverless deployment on Vercel with zero configuration required.
            </span>
          </div>
        </div>

        {/* Action */}
        <div className="pt-2 flex justify-end">
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider text-center transition-all shadow-lg shadow-emerald-900/50 flex items-center justify-center gap-2"
          >
            <Rocket className="w-4 h-4" /> Go to Vercel Dashboard
          </a>
        </div>

      </div>
    </div>
  );
};
