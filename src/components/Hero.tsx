import React, { useState, useEffect } from 'react';
import { Swords, Trophy, Users, Tv, Sparkles, ArrowRight, ShieldCheck, Flame, Radio, Clock, CheckCircle2 } from 'lucide-react';
import { Announcement } from '../types';

interface HeroProps {
  onOpenRegister: (defaultTab?: 'team' | 'solo' | 'media') => void;
  announcements: Announcement[];
  totalTeams: number;
  totalSolo: number;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenRegister,
  announcements,
  totalTeams,
  totalSolo,
}) => {
  // Countdown timer to Jan 15, 2027
  const [timeLeft, setTimeLeft] = useState({ days: 16, hours: 8, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden bg-neutral-950 text-white">
      {/* Background glow & grid effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#052e16_1px,transparent_1px),linear-gradient(to_bottom,#052e16_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-emerald-600/15 blur-[140px] rounded-full pointer-events-none" />

      {/* Announcement Marquee Ticker */}
      {announcements.length > 0 && (
        <div className="bg-emerald-950/80 border-b border-emerald-800/50 py-2.5 px-4 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-hidden text-xs">
            <div className="flex items-center gap-1.5 bg-emerald-600 text-white font-black px-2.5 py-1 rounded-lg uppercase tracking-wider shrink-0 animate-pulse">
              <Radio className="w-3.5 h-3.5" /> Live Update
            </div>
            <div className="text-emerald-200 font-medium truncate flex-1">
              <span className="font-bold text-white mr-2">[{announcements[0].tag.toUpperCase()}]</span>
              {announcements[0].title}: {announcements[0].content}
            </div>
            <span className="text-neutral-400 text-[11px] shrink-0 hidden md:inline">
              {announcements[0].date}
            </span>
          </div>
        </div>
      )}

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Title & Actions */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-bold tracking-wide shadow-lg shadow-emerald-950/50">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
              HEADSTEEL SEASON 3 • MINECRAFT HARDCORE CHAMPIONSHIP
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none uppercase font-mono">
              The Ultimate <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-500 drop-shadow-[0_0_35px_rgba(16,185,129,0.4)]">
                Headsteel
              </span> <br />
              Battle
            </h1>

            <p className="text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed">
              Register your elite squad or compete solo in the most anticipated Minecraft survival event of the year. Featuring live streaming by <span className="text-purple-400 font-bold">Media Partner SK Solo G</span>, custom PvP arenas, and high-stakes UHC survival.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onOpenRegister('team')}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold text-sm tracking-wider uppercase shadow-xl shadow-emerald-900/50 transition-all hover:scale-105 flex items-center gap-3 border border-emerald-400/40"
              >
                <Swords className="w-5 h-5" /> Register Team
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenRegister('solo')}
                className="px-8 py-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 font-extrabold text-sm tracking-wider uppercase border border-neutral-700 transition-all hover:border-emerald-500/50 flex items-center gap-2.5"
              >
                <Users className="w-5 h-5 text-emerald-400" /> Play Solo
              </button>

              <button
                onClick={() => onOpenRegister('media')}
                className="px-6 py-4 rounded-2xl bg-purple-950/80 hover:bg-purple-900 text-purple-200 font-extrabold text-sm tracking-wider uppercase border border-purple-700/60 transition-all flex items-center gap-2.5 shadow-lg shadow-purple-950/30"
              >
                <Tv className="w-5 h-5 text-purple-400" /> SK Solo G Media Partner
              </button>
            </div>

            {/* Quick stats bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-800 max-w-lg mx-auto lg:mx-0">
              <div className="bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
                <div className="text-2xl lg:text-3xl font-black text-emerald-400 font-mono">$10,000</div>
                <div className="text-xs text-neutral-400 font-medium mt-1">Prize Pool</div>
              </div>
              <div className="bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
                <div className="text-2xl lg:text-3xl font-black text-white font-mono">{totalTeams + 24}</div>
                <div className="text-xs text-neutral-400 font-medium mt-1">Squads Registered</div>
              </div>
              <div className="bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
                <div className="text-2xl lg:text-3xl font-black text-purple-400 font-mono">SK Solo G</div>
                <div className="text-xs text-neutral-400 font-medium mt-1">Lead Media</div>
              </div>
            </div>

          </div>

          {/* Right Column: Countdown & Featured Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-gradient-to-br from-neutral-900/90 to-neutral-950/90 p-8 rounded-3xl border border-emerald-500/30 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl">
              
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white text-xs font-black uppercase px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-current" /> Applications Open
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Tournament Starts In</h3>
                  <p className="text-xs text-neutral-400">Get your squad ready for battle</p>
                </div>
              </div>

              {/* Countdown Grid */}
              <div className="grid grid-cols-4 gap-3 mb-8">
                <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 text-center">
                  <div className="text-3xl font-black text-emerald-400 font-mono">{timeLeft.days}</div>
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Days</div>
                </div>
                <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 text-center">
                  <div className="text-3xl font-black text-emerald-400 font-mono">{timeLeft.hours}</div>
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Hours</div>
                </div>
                <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 text-center">
                  <div className="text-3xl font-black text-emerald-400 font-mono">{timeLeft.minutes}</div>
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Mins</div>
                </div>
                <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 text-center">
                  <div className="text-3xl font-black text-emerald-400 font-mono">{timeLeft.seconds}</div>
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Secs</div>
                </div>
              </div>

              {/* Media Partner Spotlight Badge */}
              <div className="bg-purple-950/40 border border-purple-800/40 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-600/30 flex items-center justify-center text-purple-300 font-bold text-lg border border-purple-500/40">
                  SK
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">SK Solo G</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-purple-900 text-purple-200 font-bold uppercase">Media Partner</span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-0.5">Official Live Broadcast & Highlights Channel</p>
                </div>
              </div>

              {/* Verified Badge info */}
              <div className="mt-6 pt-6 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Discord Auth Protected
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Status Tracking
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
