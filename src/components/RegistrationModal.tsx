import React, { useState } from 'react';
import { X, Swords, Users, Tv, Shield, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { RegistrationType, UserProfile } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: RegistrationType;
  currentUser: UserProfile | null;
  onLoginClick: () => void;
  onSubmitRegistration: (data: any) => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'team',
  currentUser,
  onLoginClick,
  onSubmitRegistration,
}) => {
  const [tab, setTab] = useState<RegistrationType>(defaultTab);

  // Form states
  const [teamName, setTeamName] = useState('');
  const [captainIgn, setCaptainIgn] = useState('');
  const [captainDiscord, setCaptainDiscord] = useState(currentUser?.discordId || '');
  const [region, setRegion] = useState('ASIA');
  const [contactEmail, setContactEmail] = useState(currentUser?.email || '');
  
  // Team members
  const [members, setMembers] = useState([
    { ign: '', discord: '' },
    { ign: '', discord: '' },
    { ign: '', discord: '' }
  ]);

  // Media partner states
  const [mediaChannelName, setMediaChannelName] = useState('');
  const [mediaChannelLink, setMediaChannelLink] = useState('');
  const [subscriberCount, setSubscriberCount] = useState('50K+');
  const [experience, setExperience] = useState('');

  // Solo states
  const [soloExperience, setSoloExperience] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [successMessage, setSuccessMessage] = useState(false);

  if (!isOpen) return null;

  const handleMemberChange = (index: number, field: 'ign' | 'discord', value: string) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const addMemberField = () => {
    if (members.length < 5) {
      setMembers([...members, { ign: '', discord: '' }]);
    }
  };

  const removeMemberField = (index: number) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onLoginClick();
      return;
    }

    const payload = {
      userId: currentUser.id,
      type: tab,
      status: 'pending',
      teamName: tab === 'team' ? teamName : undefined,
      captainIgn: captainIgn || currentUser.username,
      captainDiscord: captainDiscord || currentUser.discordId,
      members: tab === 'team' ? members.filter(m => m.ign.trim() !== '') : undefined,
      region,
      mediaChannelName: tab === 'media' ? mediaChannelName : undefined,
      mediaChannelLink: tab === 'media' ? mediaChannelLink : undefined,
      subscriberCount: tab === 'media' ? subscriberCount : undefined,
      experience: tab === 'solo' ? soloExperience : tab === 'media' ? experience : undefined,
      contactEmail,
      imageUrl: imageUrl.trim() !== '' ? imageUrl : currentUser.avatar,
      submissionDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    onSubmitRegistration(payload);
    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-800 bg-neutral-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Swords className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white uppercase tracking-wide">
                Headsteel Event Application
              </h2>
              <p className="text-xs text-neutral-400">Register your team, solo spot, or media partnership</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successMessage ? (
          <div className="p-12 text-center space-y-4 my-auto">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Application Submitted!</h3>
            <p className="text-sm text-neutral-400 max-w-md mx-auto">
              Your application has been received and is pending administrator review. You can track your live status in your Portal Dashboard.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Not logged in warning */}
            {!currentUser && (
              <div className="bg-indigo-950/60 border border-indigo-500/40 p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                  <span className="text-xs text-indigo-200">
                    You must be logged in with Discord to submit an application.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onLoginClick}
                  className="px-4 py-2 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl text-xs font-bold transition-all shrink-0"
                >
                  Login with Discord
                </button>
              </div>
            )}

            {/* Tabs */}
            <div className="grid grid-cols-3 gap-2 bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800">
              <button
                type="button"
                onClick={() => setTab('team')}
                className={`py-2.5 rounded-xl text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                  tab === 'team'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Swords className="w-4 h-4" /> Squad / Team
              </button>

              <button
                type="button"
                onClick={() => setTab('solo')}
                className={`py-2.5 rounded-xl text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                  tab === 'solo'
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" /> Solo Player
              </button>

              <button
                type="button"
                onClick={() => setTab('media')}
                className={`py-2.5 rounded-xl text-xs font-bold uppercase transition-all flex items-center justify-center gap-2 ${
                  tab === 'media'
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Tv className="w-4 h-4" /> SK Solo G Media
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Common Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                    Captain / Your Minecraft IGN *
                  </label>
                  <input
                    type="text"
                    required
                    value={captainIgn}
                    onChange={e => setCaptainIgn(e.target.value)}
                    placeholder="e.g. NotchFan99"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                    Discord Tag *
                  </label>
                  <input
                    type="text"
                    required
                    value={captainDiscord}
                    onChange={e => setCaptainDiscord(e.target.value)}
                    placeholder="e.g. username#1337"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                    Region / Server *
                  </label>
                  <select
                    value={region}
                    onChange={e => setRegion(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ASIA">ASIA (Mumbai / Singapore)</option>
                    <option value="EU">EU (Frankfurt / London)</option>
                    <option value="NA">NA (East / West)</option>
                    <option value="OCE">OCE (Sydney)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={e => setContactEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                  Profile Image / Group Photo / Banner URL (Optional)
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/... or paste image URL"
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Team specific fields */}
              {tab === 'team' && (
                <div className="space-y-4 pt-2 border-t border-neutral-800">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                      Team / Squad Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={teamName}
                      onChange={e => setTeamName(e.target.value)}
                      placeholder="e.g. Netherite Knights"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wide">
                        Squad Members (IGN & Discord)
                      </label>
                      <button
                        type="button"
                        onClick={addMemberField}
                        className="text-xs text-emerald-400 hover:text-emerald-300 font-bold"
                      >
                        + Add Member
                      </button>
                    </div>

                    <div className="space-y-3">
                      {members.map((member, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={member.ign}
                            onChange={e => handleMemberChange(idx, 'ign', e.target.value)}
                            placeholder={`Member ${idx + 1} IGN`}
                            className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                          />
                          <input
                            type="text"
                            value={member.discord}
                            onChange={e => handleMemberChange(idx, 'discord', e.target.value)}
                            placeholder="Discord Tag#0000"
                            className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                          />
                          {members.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeMemberField(idx)}
                              className="p-2 text-neutral-500 hover:text-red-400"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Solo specific fields */}
              {tab === 'solo' && (
                <div className="space-y-4 pt-2 border-t border-neutral-800">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                      PvP / Hardcore Experience & Background
                    </label>
                    <textarea
                      rows={3}
                      value={soloExperience}
                      onChange={e => setSoloExperience(e.target.value)}
                      placeholder="Mention previous UHCs, practice servers, or tournament rankings..."
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              )}

              {/* Media Partner specific fields */}
              {tab === 'media' && (
                <div className="space-y-4 pt-2 border-t border-purple-900/50 bg-purple-950/20 p-4 rounded-2xl border border-purple-900/30">
                  <div className="flex items-center gap-2 text-purple-300 text-xs font-bold uppercase">
                    <Tv className="w-4 h-4" /> Media Partner Application (Featuring SK Solo G)
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                        Channel / Brand Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={mediaChannelName}
                        onChange={e => setMediaChannelName(e.target.value)}
                        placeholder="e.g. SK Solo G / Streamer Name"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                        Subscriber / Follower Count *
                      </label>
                      <input
                        type="text"
                        required
                        value={subscriberCount}
                        onChange={e => setSubscriberCount(e.target.value)}
                        placeholder="e.g. 100K+ Subs / 25K Followers"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                      Channel Link (YouTube / Twitch / Kick) *
                    </label>
                    <input
                      type="url"
                      required
                      value={mediaChannelLink}
                      onChange={e => setMediaChannelLink(e.target.value)}
                      placeholder="https://youtube.com/@yourchannel"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300 mb-1.5 uppercase tracking-wide">
                      Coverage Plan & Past Portfolio
                    </label>
                    <textarea
                      rows={2}
                      value={experience}
                      onChange={e => setExperience(e.target.value)}
                      placeholder="How will you cover Headsteel? (Live VODs, Shorts, Commentating, etc.)"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className={`w-full py-4 rounded-2xl font-extrabold text-sm uppercase tracking-wider text-white shadow-xl transition-all flex items-center justify-center gap-2 ${
                    tab === 'media'
                      ? 'bg-purple-600 hover:bg-purple-500 shadow-purple-900/50'
                      : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/50'
                  }`}
                >
                  <Send className="w-4 h-4" /> Submit {tab === 'team' ? 'Squad Registration' : tab === 'solo' ? 'Solo Application' : 'Media Partner Request'}
                </button>
              </div>

            </form>

          </div>
        )}

      </div>
    </div>
  );
};
