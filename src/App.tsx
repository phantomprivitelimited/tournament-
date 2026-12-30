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
import { Shield, User, Tv, CheckCircle2, X } from 'lucide-react';

export default function App() {
  // State initialization from localStorage if available
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('headsteel_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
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

  const handleOpenRegister = (tab: RegistrationType = 'team') => {
    setRegisterDefaultTab(tab);
    setIsRegisterOpen(true);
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
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogout={() => setCurrentUser(null)}
        onOpenDeployModal={() => setIsDeployOpen(true)}
        pendingCount={pendingCount}
      />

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
                  Headsteel Season 3 Highlights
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
                    Official broadcast coverage led by SK Solo G, featuring live multi-stream commentary, cinematic highlights, and player spotlights.
                  </p>
                </div>

                <div className="bg-neutral-900/60 p-8 rounded-3xl border border-neutral-800 space-y-4 hover:border-emerald-500/50 transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono">Discord Auth & Tracking</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    Instant status tracking via our secure Discord portal. Check your application progress from Pending to Approved in real-time.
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

        {activeTab === 'dashboard' && currentUser && currentUser.role !== 'admin' && (
          <UserDashboard
            currentUser={currentUser}
            registrations={registrations}
            onDeleteRegistration={handleDeleteRegistration}
            onOpenRegister={() => handleOpenRegister('team')}
          />
        )}

        {activeTab === 'admin' && currentUser?.role === 'admin' && (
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

      {/* Discord Simulated Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5865F2] flex items-center justify-center text-white font-bold">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.011c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418 z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Discord Login</h3>
                  <p className="text-xs text-neutral-400">Choose test account profile</p>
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
                }}
                className="w-full p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center gap-3 transition-all text-left"
              >
                <img src={INITIAL_USER.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="text-sm font-bold text-white">ShadowGamer (Participant)</div>
                  <div className="text-xs text-neutral-400">ShadowGamer#0007</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setCurrentUser(ADMIN_USER);
                  setActiveTab('admin');
                  setIsLoginModalOpen(false);
                }}
                className="w-full p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center gap-3 transition-all text-left"
              >
                <img src={ADMIN_USER.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="text-sm font-bold text-emerald-400">HeadsteelOwner (Administrator)</div>
                  <div className="text-xs text-neutral-400">HeadsteelOfficial#1337</div>
                </div>
              </button>

              <button
                onClick={() => {
                  setCurrentUser(MEDIA_USER);
                  setActiveTab('media');
                  setIsLoginModalOpen(false);
                }}
                className="w-full p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center gap-3 transition-all text-left"
              >
                <img src={MEDIA_USER.avatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="text-sm font-bold text-purple-400">SK Solo G (Media Partner)</div>
                  <div className="text-xs text-neutral-400">SKSoloG#9999</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
