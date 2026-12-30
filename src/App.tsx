import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TeamsView } from './components/TeamsView';
import { MediaPartnerView } from './components/MediaPartnerView';
import { RulesScheduleView } from './components/RulesScheduleView';
import { RegistrationModal } from './components/RegistrationModal';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { VercelDeployModal } from './components/VercelDeployModal';
import { Footer } from './components/Footer';

import { Registration, Announcement, UserProfile, RegistrationStatus, RegistrationType } from './types';
import { INITIAL_REGISTRATIONS, INITIAL_ANNOUNCEMENTS, INITIAL_USER, ADMIN_USER, MEDIA_USER } from './mockData';
import confetti from 'canvas-confetti';
import { Shield, User, Tv, CheckCircle2, X, Lock, KeyRound } from 'lucide-react';

export default function App() {
  // State initialization from localStorage if available
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('headsteel_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('headsteel_admin_auth') === 'true';
  });

  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = localStorage.getItem('headsteel_registrations');
    return saved ? JSON.parse(saved) : INITIAL_REGISTRATIONS;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('headsteel_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  const [activeTab, setActiveTab] = useState<string>('home');

  // Modals
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [registerDefaultTab, setRegisterDefaultTab] = useState<RegistrationType>('team');
  const [isDeployOpen, setIsDeployOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  // Admin Password Modal
  const [isAdminPasswordModalOpen, setIsAdminPasswordModalOpen] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [adminPasswordError, setAdminPasswordError] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('headsteel_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('headsteel_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('headsteel_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('headsteel_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('headsteel_admin_auth', isAdminAuthenticated ? 'true' : 'false');
  }, [isAdminAuthenticated]);

  const handleOpenRegister = (tab: RegistrationType = 'team') => {
    setRegisterDefaultTab(tab);
    if (!currentUser) {
      // Force Discord login first before applying as requested
      setIsLoginModalOpen(true);
    } else {
      setIsRegisterOpen(true);
    }
  };

  const handleAdminTabClick = () => {
    if (isAdminAuthenticated) {
      setActiveTab('admin');
    } else {
      setIsAdminPasswordModalOpen(true);
    }
  };

  const handleAdminPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasswordInput === 'Solo123') {
      setIsAdminAuthenticated(true);
      setIsAdminPasswordModalOpen(false);
      setAdminPasswordInput('');
      setAdminPasswordError(false);
      setActiveTab('admin');
    } else {
      setAdminPasswordError(true);
    }
  };

  const handleAddRegistration = (newReg: Omit<Registration, 'id'>) => {
    const created: Registration = {
      ...newReg,
      id: 'reg_' + Math.random().toString(36).substring(2, 9),
    };
    setRegistrations(prev => [created, ...prev]);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleUpdateStatus = (id: string, status: RegistrationStatus, notes?: string) => {
    setRegistrations(prev =>
      prev.map(r => (r.id === id ? { ...r, status, adminNotes: notes || r.adminNotes } : r))
    );
  };

  const handleDeleteRegistration = (id: string) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  const handleAddAnnouncement = (ann: Announcement) => {
    setAnnouncements(prev => [ann, ...prev]);
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };

  const pendingCount = registrations.filter(r => r.status === 'pending').length;
  const totalTeams = registrations.filter(r => r.type === 'team').length;
  const totalSolo = registrations.filter(r => r.type === 'solo').length;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Navbar with custom Admin click handler */}
      <header className="sticky top-0 z-50 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-green-700 flex items-center justify-center shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition-transform border border-emerald-400/30">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-500 font-mono">
                    HEADSTEEL
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60 uppercase">
                    SEASON 1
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
                <Shield className="w-4 h-4" /> Teams & Solo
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
                <Shield className="w-4 h-4" /> Rules & Schedule
              </button>

              <button
                onClick={handleAdminTabClick}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 relative ${
                  activeTab === 'admin'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50'
                    : 'text-emerald-400 hover:text-emerald-300 hover:bg-neutral-800/50'
                }`}
              >
                <Lock className="w-4 h-4" /> Admin Portal
                {pendingCount > 0 && isAdminAuthenticated && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {pendingCount}
                  </span>
                )}
              </button>

              {currentUser && (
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
                onClick={() => setIsDeployOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-xs font-semibold text-neutral-200 transition-colors shadow-sm"
                title="Host this app on Vercel"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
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
                    onClick={() => setCurrentUser(null)}
                    className="p-2 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-neutral-800 transition-colors ml-1"
                    title="Logout / Switch Account"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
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
      </header>

      {/* Main Content View */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            <Hero
              onOpenRegister={handleOpenRegister}
              announcements={announcements}
              totalTeams={totalTeams}
              totalSolo={totalSolo}
            />

            {/* Quick Overview Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
              <div className="text-center space-y-4 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-800/50">
                  Headsteel Season 1 Highlights
                </div>
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight font-mono">
                  Why Compete in <span className="text-emerald-400">Headsteel</span>?
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base">
                  The ultimate survival competition featuring custom hardcore biomes, high-stakes PvP, and professional broadcasting.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-neutral-900/60 p-8 rounded-3xl border border-neutral-800 space-y-4 hover:border-emerald-500/50 transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Shield className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono">Squad & Solo Queues</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    Register a 4-player elite squad or enter the Solo Survival pool. Custom matchmaking ensures balanced, intense competition.
                  </p>
                </div>

                <div className="bg-neutral-900/60 p-8 rounded-3xl border border-neutral-800 space-y-4 hover:border-purple-500/50 transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                    <Tv className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono">Media Partner SK Solo G</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    Official broadcast coverage led by SK Solo G (<a href="https://www.youtube.com/@sk_solo_g" target="_blank" rel="noreferrer" className="text-purple-400 underline">youtube.com/@sk_solo_g</a>), featuring live commentary and player spotlights.
                  </p>
                </div>

                <div className="bg-neutral-900/60 p-8 rounded-3xl border border-neutral-800 space-y-4 hover:border-emerald-500/50 transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono">Discord Auth Required</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    All participants must log in with Discord first before applying. Instant status tracking from Pending to Approved in real-time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'teams' && (
          <TeamsView
            registrations={registrations}
            onOpenRegister={handleOpenRegister}
          />
        )}

        {activeTab === 'media' && (
          <MediaPartnerView
            registrations={registrations}
            onOpenRegister={handleOpenRegister}
          />
        )}

        {activeTab === 'rules' && <RulesScheduleView />}

        {activeTab === 'dashboard' && currentUser && (
          <UserDashboard
            currentUser={currentUser}
            registrations={registrations}
            onDeleteRegistration={handleDeleteRegistration}
            onOpenRegister={() => handleOpenRegister('team')}
          />
        )}

        {activeTab === 'admin' && isAdminAuthenticated && (
          <AdminDashboard
            registrations={registrations}
            announcements={announcements}
            onUpdateStatus={handleUpdateStatus}
            onDeleteRegistration={handleDeleteRegistration}
            onAddAnnouncement={handleAddAnnouncement}
            onDeleteAnnouncement={handleDeleteAnnouncement}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onOpenDeployModal={() => setIsDeployOpen(true)} />

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        defaultTab={registerDefaultTab}
        currentUser={currentUser}
        onLoginClick={() => {
          setIsRegisterOpen(false);
          setIsLoginModalOpen(true);
        }}
        onSubmitRegistration={handleAddRegistration}
      />

      {/* Vercel Deploy Modal */}
      <VercelDeployModal
        isOpen={isDeployOpen}
        onClose={() => setIsDeployOpen(false)}
      />

      {/* Admin Password Prompt Modal */}
      {isAdminPasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white uppercase">Admin Portal Locked</h3>
                  <p className="text-xs text-neutral-400">Password required for administrator access</p>
                </div>
              </div>
              <button
                onClick={() => setIsAdminPasswordModalOpen(false)}
                className="p-2 rounded-xl text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdminPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase">
                  Admin Password <span className="text-neutral-500">(Hint: Solo123)</span>
                </label>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="password"
                    required
                    value={adminPasswordInput}
                    onChange={e => {
                      setAdminPasswordInput(e.target.value);
                      setAdminPasswordError(false);
                    }}
                    placeholder="Enter password..."
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                {adminPasswordError && (
                  <p className="text-xs text-red-400 mt-1.5 font-medium">
                    Incorrect password. The administrator password is Solo123.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-900/40"
              >
                Unlock Administrator Access
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Discord Simulated Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5865F2] flex items-center justify-center text-white font-bold">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.011c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Discord Login Required</h3>
                  <p className="text-xs text-neutral-400">Please log in with Discord before applying</p>
                </div>
              </div>
              <button
                onClick={() => setIsLoginModalOpen(false)}
                className="p-2 rounded-xl text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setCurrentUser(INITIAL_USER);
                  setIsLoginModalOpen(false);
                  setIsRegisterOpen(true);
                }}
                className="w-full p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center gap-3 transition-all text-left"
              >
                <img src={INITIAL_USER.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="text-sm font-bold text-white">Continue as ShadowGamer</div>
                  <div className="text-xs text-neutral-400">ShadowGamer#0007 • Participant</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setCurrentUser(MEDIA_USER);
                  setIsLoginModalOpen(false);
                  setIsRegisterOpen(true);
                }}
                className="w-full p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center gap-3 transition-all text-left"
              >
                <img src={MEDIA_USER.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="text-sm font-bold text-purple-400">Continue as SK Solo G</div>
                  <div className="text-xs text-neutral-400">SKSoloG#9999 • Media Partner</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
