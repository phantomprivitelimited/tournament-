import React, { useState } from 'react';
import { LayoutDashboard, CheckCircle2, XCircle, Clock, Trash2, Download, Plus, Search, Shield, Megaphone, Users, Swords, Tv } from 'lucide-react';
import { Registration, Announcement, RegistrationStatus } from '../types';

interface AdminDashboardProps {
  registrations: Registration[];
  announcements: Announcement[];
  onUpdateStatus: (id: string, status: RegistrationStatus, notes?: string) => void;
  onDeleteRegistration: (id: string) => void;
  onAddAnnouncement: (ann: Announcement) => void;
  onDeleteAnnouncement: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  registrations,
  announcements,
  onUpdateStatus,
  onDeleteRegistration,
  onAddAnnouncement,
  onDeleteAnnouncement,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'submissions' | 'announcements'>('submissions');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');

  // New announcement modal / form
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTag, setNewTag] = useState<'info' | 'urgent' | 'update'>('info');

  const filteredRegs = registrations.filter(r => {
    const matchesStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchesSearch =
      r.captainIgn.toLowerCase().includes(search.toLowerCase()) ||
      (r.teamName && r.teamName.toLowerCase().includes(search.toLowerCase())) ||
      r.region.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;
    const newAnn: Announcement = {
      id: 'ann_' + Date.now(),
      title: newTitle,
      content: newContent,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      tag: newTag,
    };
    onAddAnnouncement(newAnn);
    setNewTitle('');
    setNewContent('');
  };

  const exportToJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(registrations, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `headsteel_registrations_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const totalTeams = registrations.filter(r => r.type === 'team').length;
  const totalSolo = registrations.filter(r => r.type === 'solo').length;
  const totalMedia = registrations.filter(r => r.type === 'media').length;
  const pendingCount = registrations.filter(r => r.status === 'pending').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Admin Header */}
      <div className="bg-neutral-900/80 p-8 rounded-3xl border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-950 text-red-400 text-xs font-bold uppercase tracking-wider mb-3 border border-red-800/50">
            <Shield className="w-3.5 h-3.5" /> Administrator Control Panel
          </div>
          <h1 className="text-3xl font-black text-white uppercase font-mono">
            Headsteel Management
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Review submissions, update status, manage tournament announcements, and export roster data.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportToJson}
            className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 border border-neutral-700"
          >
            <Download className="w-4 h-4 text-emerald-400" /> Export JSON
          </button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800">
          <div className="text-3xl font-black text-emerald-400 font-mono">{registrations.length}</div>
          <div className="text-xs text-neutral-400 font-medium mt-1">Total Submissions</div>
        </div>
        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800">
          <div className="text-3xl font-black text-amber-400 font-mono">{pendingCount}</div>
          <div className="text-xs text-neutral-400 font-medium mt-1">Pending Review</div>
        </div>
        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800">
          <div className="text-3xl font-black text-blue-400 font-mono">{totalTeams} Squads / {totalSolo} Solo</div>
          <div className="text-xs text-neutral-400 font-medium mt-1">Participants Breakdown</div>
        </div>
        <div className="bg-neutral-900/60 p-6 rounded-3xl border border-neutral-800">
          <div className="text-3xl font-black text-purple-400 font-mono">{totalMedia}</div>
          <div className="text-xs text-neutral-400 font-medium mt-1">Media Partners</div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-neutral-800 pb-4">
        <button
          onClick={() => setActiveSubTab('submissions')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-2 ${
            activeSubTab === 'submissions'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-neutral-400 hover:text-white bg-neutral-900'
          }`}
        >
          <Users className="w-4 h-4" /> Submissions Management ({registrations.length})
        </button>
        <button
          onClick={() => setActiveSubTab('announcements')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase transition-all flex items-center gap-2 ${
            activeSubTab === 'announcements'
              ? 'bg-emerald-600 text-white shadow'
              : 'text-neutral-400 hover:text-white bg-neutral-900'
          }`}
        >
          <Megaphone className="w-4 h-4" /> Announcements Ticker ({announcements.length})
        </button>
      </div>

      {/* SUBMISSIONS TAB CONTENT */}
      {activeSubTab === 'submissions' && (
        <div className="space-y-6">
          
          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1 bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 w-full sm:w-auto">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  filterStatus === 'all' ? 'bg-emerald-600 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  filterStatus === 'pending' ? 'bg-amber-600 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilterStatus('approved')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  filterStatus === 'approved' ? 'bg-emerald-600 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Approved
              </button>
              <button
                onClick={() => setFilterStatus('waitlist')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  filterStatus === 'waitlist' ? 'bg-blue-600 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Waitlist
              </button>
              <button
                onClick={() => setFilterStatus('rejected')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  filterStatus === 'rejected' ? 'bg-red-600 text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Rejected
              </button>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search submissions..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Table / List */}
          <div className="space-y-4">
            {filteredRegs.map(reg => (
              <div
                key={reg.id}
                className="bg-neutral-900/80 p-6 rounded-3xl border border-neutral-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-emerald-950 text-emerald-400 border border-emerald-800">
                      {reg.type.toUpperCase()}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      reg.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' :
                      reg.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                      reg.status === 'waitlist' ? 'bg-blue-500/20 text-blue-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {reg.status}
                    </span>
                    <span className="text-xs text-neutral-500 font-mono">ID: {reg.id}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-mono">
                    {reg.type === 'team' ? reg.teamName : reg.type === 'media' ? reg.mediaChannelName : reg.captainIgn}
                  </h3>

                  <div className="flex flex-wrap gap-4 text-xs text-neutral-400">
                    <span>Captain: <strong className="text-neutral-200">{reg.captainIgn}</strong> ({reg.captainDiscord})</span>
                    <span>Region: <strong className="text-neutral-200">{reg.region}</strong></span>
                    <span>Email: <strong className="text-neutral-200">{reg.contactEmail}</strong></span>
                  </div>

                  {reg.members && reg.members.length > 0 && (
                    <div className="text-xs text-neutral-400">
                      Members: {reg.members.map(m => m.ign).join(', ')}
                    </div>
                  )}
                </div>

                {/* Admin Status Action Buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => onUpdateStatus(reg.id, 'approved', 'Approved by Headsteel Admin')}
                    className="px-3 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white text-xs font-bold transition-all border border-emerald-500/40 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                  </button>

                  <button
                    onClick={() => onUpdateStatus(reg.id, 'waitlist', 'Placed on waitlist')}
                    className="px-3 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white text-xs font-bold transition-all border border-blue-500/40 flex items-center gap-1.5"
                  >
                    <Clock className="w-3.5 h-3.5" /> Waitlist
                  </button>

                  <button
                    onClick={() => onUpdateStatus(reg.id, 'rejected', 'Did not meet requirements')}
                    className="px-3 py-2 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white text-xs font-bold transition-all border border-red-500/40 flex items-center gap-1.5"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </button>

                  <button
                    onClick={() => onDeleteRegistration(reg.id)}
                    className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-red-400 transition-colors"
                    title="Delete Submission"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ANNOUNCEMENTS TAB CONTENT */}
      {activeSubTab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Create Form */}
          <div className="lg:col-span-5 bg-neutral-900/80 p-6 rounded-3xl border border-neutral-800 space-y-4">
            <h3 className="text-lg font-bold text-white uppercase font-mono">Post Announcement</h3>
            
            <form onSubmit={handleCreateAnnouncement} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Server Maintenance Notice"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Tag</label>
                <select
                  value={newTag}
                  onChange={e => setNewTag(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="info">Info</option>
                  <option value="update">Update</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">Content *</label>
                <textarea
                  rows={4}
                  required
                  value={newContent}
                  onChange={e => setNewContent(e.target.value)}
                  placeholder="Enter announcement details..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-900/40"
              >
                Publish Announcement
              </button>
            </form>
          </div>

          {/* List of Announcements */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-white uppercase font-mono">Active Ticker Items ({announcements.length})</h3>
            
            <div className="space-y-4">
              {announcements.map(ann => (
                <div key={ann.id} className="bg-neutral-900/80 p-6 rounded-3xl border border-neutral-800 flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        ann.tag === 'urgent' ? 'bg-red-950 text-red-400 border border-red-800' :
                        ann.tag === 'update' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                        'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}>
                        {ann.tag}
                      </span>
                      <span className="text-xs text-neutral-500 font-mono">{ann.date}</span>
                    </div>
                    <h4 className="text-base font-bold text-white">{ann.title}</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">{ann.content}</p>
                  </div>

                  <button
                    onClick={() => onDeleteAnnouncement(ann.id)}
                    className="p-2 text-neutral-500 hover:text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
