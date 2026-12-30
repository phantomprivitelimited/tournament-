import React from 'react';
import { Tv, Radio, Youtube, Twitch, ExternalLink, Sparkles, CheckCircle2, Play, Users, Award } from 'lucide-react';
import { Registration } from '../types';

interface MediaPartnerViewProps {
  registrations: Registration[];
  onOpenRegister: (tab?: 'team' | 'solo' | 'media') => void;
}

export const MediaPartnerView: React.FC<MediaPartnerViewProps> = ({
  registrations,
  onOpenRegister,
}) => {
  const mediaPartners = registrations.filter(r => r.type === 'media' && r.status === 'approved');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Feature Banner: SK Solo G */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-950 via-neutral-950 to-neutral-900 rounded-3xl border border-purple-500/40 p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-900/80 text-purple-200 text-xs font-black uppercase tracking-wider border border-purple-700/50 shadow-lg">
              <Tv className="w-4 h-4 text-purple-400" /> Official Headsteel Media Partner Spotlight
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-white font-mono uppercase tracking-tight">
              SK Solo G <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-purple-500">
                Exclusive Broadcast & Live Coverage
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
              SK Solo G is the primary official broadcast partner for Headsteel Season 1 (<a href="https://www.youtube.com/@sk_solo_g" target="_blank" rel="noreferrer" className="text-purple-300 underline font-bold">youtube.com/@sk_solo_g</a>). Catch live multi-perspective casting, player interviews, and clutch moments.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://www.youtube.com/@sk_solo_g"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-lg shadow-red-950/50"
              >
                <Youtube className="w-4 h-4" /> YouTube (@sk_solo_g)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://twitch.tv"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2.5 shadow-lg shadow-purple-950/50"
              >
                <Twitch className="w-4 h-4" /> Twitch Live Stream
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => onOpenRegister('media')}
                className="px-6 py-3.5 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-purple-300 font-bold text-xs uppercase tracking-wider transition-all border border-purple-800/60 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Apply as Media Partner
              </button>
            </div>
          </div>

          {/* Right Preview Card */}
          <div className="lg:col-span-4 bg-neutral-950/80 p-6 rounded-2xl border border-purple-500/30 text-center space-y-4 shadow-xl">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-purple-500/50 mx-auto shadow-lg">
              <img src="/assets/aistudio/image_ffa653c7.png" alt="SK Solo G" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">SK Solo G Official</h3>
              <p className="text-xs text-purple-400 font-medium">Lead Tournament Broadcaster</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-neutral-800 text-left text-xs">
              <div className="bg-neutral-900 p-3 rounded-xl">
                <div className="text-purple-400 font-bold text-sm font-mono">150K+</div>
                <div className="text-neutral-400">Subscribers</div>
              </div>
              <div className="bg-neutral-900 p-3 rounded-xl">
                <div className="text-emerald-400 font-bold text-sm font-mono">1080p 60FPS</div>
                <div className="text-neutral-400">Stream Quality</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Broadcast Schedule & Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold">
            <Radio className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Group Stage Live</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Live casting of all 16 group stage matches with guest pro players as co-commentators.
          </p>
        </div>

        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center font-bold">
            <Play className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Grand Finals VODs</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Full 4K VOD uploads with cinematic editing and player comms highlighted.
          </p>
        </div>

        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">MVP Interviews</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Exclusive post-match interviews with the surviving champions and MVP team captains.
          </p>
        </div>
      </div>

      {/* Approved Media Partners List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-white uppercase font-mono">
              Approved Media Partners
            </h2>
            <p className="text-xs text-neutral-400">Creators broadcasting Headsteel Season 3</p>
          </div>

          <button
            onClick={() => onOpenRegister('media')}
            className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider transition-all"
          >
            + Apply for Media Slot
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaPartners.map(partner => (
            <div key={partner.id} className="bg-neutral-900/80 p-6 rounded-3xl border border-purple-900/50 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-purple-950 text-purple-300 border border-purple-800 text-[10px] font-bold uppercase">
                  Media Partner
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black text-white font-mono">{partner.mediaChannelName}</h3>
                <p className="text-xs text-neutral-400">Contact: {partner.captainIgn} ({partner.captainDiscord})</p>
              </div>

              {partner.experience && (
                <p className="text-xs text-neutral-300 bg-neutral-950/60 p-3 rounded-2xl border border-neutral-800">
                  {partner.experience}
                </p>
              )}

              {partner.mediaChannelLink && (
                <a
                  href={partner.mediaChannelLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-purple-950 hover:bg-purple-900 text-purple-200 text-xs font-bold border border-purple-800/80 transition-colors"
                >
                  <span>Visit Channel</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
