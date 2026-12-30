import React from 'react';
import { Shield, Swords, Tv, Calendar, User, LayoutDashboard, LogIn, LogOut, Sparkles, Terminal, Rocket } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onOpenDeployModal: () => void;
  pendingCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  onLoginClick,
  onLogout,
  onOpenDeployModal,
  pendingCount,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-700 flex items-center justify-center shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform border border-emerald-400/30">
              <Swords className="w-6 h-6 text-white transform -rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-500 font-mono">
                  HEADSTEEL
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 uppercase">
                  S3 2026
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-medium tracking-wide">
                Minecraft Championship & UHC
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="hidden lg:flex items-center gap-1 bg-neutral-900/60 p-1.5 rounded-2xl border border-neutral-800/80">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'home'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
              }`}
            >
              <Shield className="w-4 h-4" /> Home
            </button>

            <button
              onClick={() => setActiveTab('teams')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'teams'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
              }`}
            >
              <Swords className="w-4 h-4" /> Teams & Solo
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'media'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
              }`}
            >
              <Tv className="w-4 h-4 text-purple-400" /> Media: SK Solo G
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-purple-950 text-purple-300 border border-purple-800/50 font-bold">
                PARTNER
              </span>
            </button>

            <button
              onClick={() => setActiveTab('rules')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'rules'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
              }`}
            >
              <Calendar className="w-4 h-4" /> Rules & Schedule
            </button>

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 relative ${
                  activeTab === 'admin'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                    : 'text-emerald-400 hover:text-emerald-300 hover:bg-neutral-800/50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" /> Admin
                {pendingCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {pendingCount}
                  </span>
                )}
              </button>
            )}

            {currentUser && currentUser.role !== 'admin' && (
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                  activeTab === 'dashboard'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
                }`}
              >
                <User className="w-4 h-4" /> My Applications
              </button>
            )}
          </nav>

          {/* Right actions: Deploy on Vercel + Discord Auth */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenDeployModal}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-xs font-semibold text-neutral-200 transition-colors shadow-sm"
              title="Host this app on Vercel"
            >
              <Rocket className="w-3.5 h-3.5 text-emerald-400" />
              <span>Deploy to Vercel</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-3 bg-neutral-900/80 p-1.5 pr-3 rounded-2xl border border-neutral-800">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="w-9 h-9 rounded-xl object-cover border border-emerald-500/50"
                />
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-neutral-200 flex items-center gap-1.5">
                    {currentUser.username}
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-[10px] text-neutral-400 font-mono">
                    {currentUser.discordId}
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 transition-colors ml-1"
                  title="Logout / Switch Account"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white text-xs font-bold transition-all shadow-lg shadow-[#5865F2]/20 hover:scale-[1.02]"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.011c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                <span>Login with Discord</span>
              </button>
            )}

          </div>

        </div>
      </div>

      {/* Mobile sub-navigation bar */}
      <div className="lg:hidden flex items-center justify-around bg-neutral-900 border-t border-neutral-800 py-2 px-1 text-xs">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg ${activeTab === 'home' ? 'text-emerald-400 font-bold' : 'text-neutral-400'}`}
        >
          <Shield className="w-4 h-4" /> Home
        </button>
        <button
          onClick={() => setActiveTab('teams')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg ${activeTab === 'teams' ? 'text-emerald-400 font-bold' : 'text-neutral-400'}`}
        >
          <Swords className="w-4 h-4" /> Teams
        </button>
        <button
          onClick={() => setActiveTab('media')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg ${activeTab === 'media' ? 'text-purple-400 font-bold' : 'text-neutral-400'}`}
        >
          <Tv className="w-4 h-4" /> SK Solo G
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg ${activeTab === 'rules' ? 'text-emerald-400 font-bold' : 'text-neutral-400'}`}
        >
          <Calendar className="w-4 h-4" /> Rules
        </button>
        {currentUser?.role === 'admin' && (
          <button
            onClick={() => setActiveTab('admin')}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg relative ${activeTab === 'admin' ? 'text-emerald-400 font-bold' : 'text-neutral-400'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> Admin
            {pendingCount > 0 && (
              <span className="absolute top-0 right-2 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>
        )}
        {currentUser && currentUser.role !== 'admin' && (
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg ${activeTab === 'dashboard' ? 'text-emerald-400 font-bold' : 'text-neutral-400'}`}
          >
            <User className="w-4 h-4" /> Portal
          </button>
        )}
      </div>
    </header>
  );
};
