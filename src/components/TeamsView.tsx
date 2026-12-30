import React, { useState } from 'react';
import { Swords, Users, Tv, Search, CheckCircle2, Clock, ShieldAlert, Globe, ExternalLink } from 'lucide-react';
import { Registration } from '../types';

interface TeamsViewProps {
  registrations: Registration[];
  onOpenRegister: (tab?: 'team' | 'solo' | 'media') => void;
}

export const TeamsView: React.FC<TeamsViewProps> = ({
  registrations,
  onOpenRegister,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'team' | 'solo' | 'media'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = registrations.filter(reg => {
    const matchesType = filterType === 'all' || reg.type === filterType;
    const matchesSearch =
      reg.captainIgn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (reg.teamName && reg.teamName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      reg.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (reg.mediaChannelName && reg.mediaChannelName.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-neutral-900/60 p-8 rounded-3xl border border-neutral-800 backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-800/50">
            <Swords className="w-3.5 h-3.5" /> Official Roster Directory
          </div>
          <h1 className="text-3xl font-black text-white uppercase font-mono">
            Registered Teams & Participants
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Browse all approved squads, solo contenders, and media partners for Headsteel Season 3.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onOpenRegister('team')}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-900/40 flex items-center gap-2"
          >
            <Swords className="w-4 h-4" /> Register Squad
          </button>
          <button
            onClick={() => onOpenRegister('solo')}
            className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 border border-neutral-700"
          >
            <Users className="w-4 h-4 text-emerald-400" /> Play Solo
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Type Filter Tabs */}
        <div className="flex items-center gap-1 bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              filterType === 'all' ? 'bg-emerald-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            All ({registrations.length})
          </button>
          <button
            onClick={() => setFilterType('team')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
              filterType === 'team' ? 'bg-emerald-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Swords className="w-3.5 h-3.5" /> Teams
          </button>
          <button
            onClick={() => setFilterType('solo')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
              filterType === 'solo' ? 'bg-emerald-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Solo
          </button>
          <button
            onClick={() => setFilterType('media')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
              filterType === 'media' ? 'bg-purple-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Tv className="w-3.5 h-3.5" /> Media Partners
          </button>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by IGN, team name, region..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

      </div>

      {/* Grid of Registrations */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-neutral-900/40 rounded-3xl border border-neutral-800">
          <Users className="w-12 h-12 text-neutral-600 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white">No registrations found</h3>
          <p className="text-xs text-neutral-400 mt-1">Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(reg => (
            <div
              key={reg.id}
              className={`bg-neutral-900/80 rounded-3xl border p-6 flex flex-col justify-between transition-all hover:border-emerald-500/50 shadow-xl ${
                reg.type === 'media'
                  ? 'border-purple-900/60 bg-gradient-to-br from-purple-950/20 to-neutral-900/90'
                  : 'border-neutral-800'
              }`}
            >
              <div>
                
                {/* Top badge row */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 ${
                    reg.type === 'team'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/60'
                      : reg.type === 'solo'
                      ? 'bg-blue-950 text-blue-400 border border-blue-800/60'
                      : 'bg-purple-950 text-purple-300 border border-purple-800/60'
                  }`}>
                    {reg.type === 'team' && <Swords className="w-3 h-3" />}
                    {reg.type === 'solo' && <Users className="w-3 h-3" />}
                    {reg.type === 'media' && <Tv className="w-3 h-3" />}
                    {reg.type === 'media' ? 'Media Partner' : reg.type}
                  </span>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1 ${
                    reg.status === 'approved'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : reg.status === 'pending'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : reg.status === 'waitlist'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                      : 'bg-red-500/20 text-red-400 border border-red-500/40'
                  }`}>
                    {reg.status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
                    {reg.status === 'pending' && <Clock className="w-3 h-3" />}
                    {reg.status}
                  </span>
                </div>

                {/* Main Heading */}
                <div className="flex items-center gap-4 mb-4">
                  {reg.imageUrl && (
                    <img
                      src={reg.imageUrl}
                      alt=""
                      className="w-14 h-14 rounded-2xl object-cover border border-emerald-500/40 shadow-md shrink-0"
                    />
                  )}
                  <div>
                    {reg.type === 'team' ? (
                      <>
                        <h3 className="text-xl font-black text-white font-mono mb-0.5">
                          {reg.teamName}
                        </h3>
                        <p className="text-xs text-emerald-400 font-medium">
                          Captain: {reg.captainIgn} ({reg.captainDiscord})
                        </p>
                      </>
                    ) : reg.type === 'media' ? (
                      <>
                        <h3 className="text-xl font-black text-purple-300 font-mono mb-0.5">
                          {reg.mediaChannelName}
                        </h3>
                        <p className="text-xs text-neutral-400 font-medium">
                          Representative: {reg.captainIgn}
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="text-xl font-black text-white font-mono mb-0.5">
                          {reg.captainIgn}
                        </h3>
                        <p className="text-xs text-blue-400 font-medium">
                          Solo Contender • {reg.captainDiscord}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Details / Members */}
                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <Globe className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Region: <strong className="text-neutral-200">{reg.region}</strong></span>
                  </div>

                  {reg.type === 'team' && reg.members && reg.members.length > 0 && (
                    <div className="bg-neutral-950/60 p-3 rounded-2xl border border-neutral-800/80 space-y-1.5">
                      <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                        Squad Members ({reg.members.length}):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {reg.members.map((m, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-lg bg-neutral-900 text-xs text-neutral-300 border border-neutral-800">
                            {m.ign}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {reg.type === 'media' && reg.mediaChannelLink && (
                    <a
                      href={reg.mediaChannelLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-bold bg-purple-950/60 px-3 py-2 rounded-xl border border-purple-800/50 transition-colors w-full justify-center"
                    >
                      <span>Visit Channel ({reg.subscriberCount || 'Official'})</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {reg.experience && reg.type === 'solo' && (
                    <p className="text-xs text-neutral-400 bg-neutral-950/50 p-2.5 rounded-xl border border-neutral-800 italic">
                      "{reg.experience}"
                    </p>
                  )}
                </div>

              </div>

              {/* Footer submission info */}
              <div className="mt-6 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                <span>ID: {reg.id}</span>
                <span>{reg.submissionDate}</span>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
