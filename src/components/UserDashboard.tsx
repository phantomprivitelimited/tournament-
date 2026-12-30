import React from 'react';
import { User, Swords, CheckCircle2, Clock, AlertCircle, Trash2, ExternalLink } from 'lucide-react';
import { Registration, UserProfile } from '../types';

interface UserDashboardProps {
  currentUser: UserProfile;
  registrations: Registration[];
  onDeleteRegistration: (id: string) => void;
  onOpenRegister: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  currentUser,
  registrations,
  onDeleteRegistration,
  onOpenRegister,
}) => {
  const userRegs = registrations.filter(r => r.userId === currentUser.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* User Info Header */}
      <div className="bg-neutral-900/80 p-8 rounded-3xl border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
        <div className="flex items-center gap-5">
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white font-mono">{currentUser.username}</h1>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800 uppercase">
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono mt-1">Discord Tag: {currentUser.discordId}</p>
            <p className="text-xs text-neutral-500 mt-0.5">Email: {currentUser.email}</p>
          </div>
        </div>

        <button
          onClick={onOpenRegister}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-900/40 transition-all flex items-center gap-2"
        >
          <Swords className="w-4 h-4" /> Submit New Application
        </button>
      </div>

      {/* Submissions List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-white uppercase font-mono">
            My Submissions & Applications ({userRegs.length})
          </h2>
        </div>

        {userRegs.length === 0 ? (
          <div className="bg-neutral-900/40 p-12 text-center rounded-3xl border border-neutral-800 space-y-4">
            <Swords className="w-12 h-12 text-neutral-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No applications submitted yet</h3>
            <p className="text-xs text-neutral-400 max-w-sm mx-auto">
              Ready to compete in Headsteel? Register your squad, solo slot, or media partnership today!
            </p>
            <button
              onClick={onOpenRegister}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase"
            >
              Start Application
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {userRegs.map(reg => (
              <div
                key={reg.id}
                className="bg-neutral-900/80 p-6 rounded-3xl border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider bg-emerald-950 text-emerald-400 border border-emerald-800">
                      {reg.type.toUpperCase()}
                    </span>

                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1.5 ${
                      reg.status === 'approved'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : reg.status === 'pending'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : reg.status === 'waitlist'
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                        : 'bg-red-500/20 text-red-400 border border-red-500/40'
                    }`}>
                      {reg.status === 'approved' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {reg.status === 'pending' && <Clock className="w-3.5 h-3.5" />}
                      Status: {reg.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-mono">
                    {reg.type === 'team' ? reg.teamName : reg.type === 'media' ? reg.mediaChannelName : reg.captainIgn}
                  </h3>

                  <div className="flex flex-wrap gap-4 text-xs text-neutral-400">
                    <span>Captain: <strong className="text-neutral-200">{reg.captainIgn}</strong></span>
                    <span>Region: <strong className="text-neutral-200">{reg.region}</strong></span>
                    <span>Submitted: <strong className="text-neutral-200">{reg.submissionDate}</strong></span>
                  </div>

                  {reg.adminNotes && (
                    <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800 text-xs text-emerald-300">
                      <strong>Admin Notes:</strong> {reg.adminNotes}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                  <button
                    onClick={() => onDeleteRegistration(reg.id)}
                    className="p-3 rounded-xl bg-red-950/40 text-red-400 hover:bg-red-900/60 border border-red-900/60 transition-colors"
                    title="Cancel Application"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
