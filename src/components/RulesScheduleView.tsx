import React from 'react';
import { Calendar, ShieldAlert, CheckCircle2, Clock, MapPin, Swords, AlertTriangle } from 'lucide-react';

export const RulesScheduleView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="bg-neutral-900/60 p-8 rounded-3xl border border-neutral-800 backdrop-blur-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-800/50">
          <Calendar className="w-3.5 h-3.5" /> Official Tournament Guide
        </div>
        <h1 className="text-3xl font-black text-white uppercase font-mono">
          Rules & Schedule
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Review the Headsteel Season 3 rulebook, hardcore mechanics, and event timeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Rules Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-neutral-900/80 p-8 rounded-3xl border border-neutral-800 space-y-6">
            <h2 className="text-xl font-black text-white uppercase font-mono flex items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-emerald-400" /> Tournament Rulebook
            </h2>

            <div className="space-y-4 text-sm text-neutral-300">
              <div className="bg-neutral-950/60 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1. Hardcore Mode & Permadeath
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Health does not regenerate naturally. Golden apples, potions, and regen beacons are permitted. Once a player dies, they are permanently eliminated from the match unless revived by teammate totems (if configured in squad mode).
                </p>
              </div>

              <div className="bg-neutral-950/60 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 2. Version & Client Mods
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Played on <strong className="text-emerald-400">Minecraft Java Edition 1.20.4</strong>. Approved mods include OptiFine, Sodium, Iris, and essential cosmetic/performance mods. X-ray, cheat clients, or hacked clients result in instant permanent blacklisting.
                </p>
              </div>

              <div className="bg-neutral-950/60 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 3. Discord Voice & Communication
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  All team captains must join the Headsteel Discord server 30 minutes before match time. Team voice channels are monitored by referees during the match.
                </p>
              </div>

              <div className="bg-neutral-950/60 p-4 rounded-2xl border border-neutral-800 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 4. Media Partner Coverage
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Media Partner SK Solo G and approved partners have priority access to spectator modes and player interviews. Streamers must have a 30-second broadcast delay enabled.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Timeline Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-neutral-900/80 p-8 rounded-3xl border border-neutral-800 space-y-6">
            <h2 className="text-xl font-black text-white uppercase font-mono flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-emerald-400" /> Event Schedule
            </h2>

            <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-500/30">
              
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-neutral-900" />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Jan 05, 2027</span>
                <h4 className="text-sm font-bold text-white mt-0.5">Applications Deadline</h4>
                <p className="text-xs text-neutral-400 mt-1">Last day to submit team and solo registrations.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-neutral-900" />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Jan 10, 2027</span>
                <h4 className="text-sm font-bold text-white mt-0.5">Bracket Reveal & Scrims</h4>
                <p className="text-xs text-neutral-400 mt-1">Group stage groupings announced live by SK Solo G.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-neutral-900" />
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Jan 15, 2027</span>
                <h4 className="text-sm font-bold text-white mt-0.5">Group Stage Matches</h4>
                <p className="text-xs text-neutral-400 mt-1">16 squads battle across 4 custom hardcore biomes.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-neutral-900" />
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Jan 18, 2027</span>
                <h4 className="text-sm font-bold text-white mt-0.5">Grand Finals & Closing Ceremony</h4>
                <p className="text-xs text-neutral-400 mt-1">The final survival showdown broadcasted live worldwide.</p>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
