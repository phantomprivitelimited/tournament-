export type RegistrationType = 'solo' | 'team' | 'media';
export type RegistrationStatus = 'pending' | 'approved' | 'rejected' | 'waitlist';

export interface Registration {
  id: string;
  userId: string;
  type: RegistrationType;
  status: RegistrationStatus;
  teamName?: string;
  captainIgn: string;
  captainDiscord: string;
  members?: { ign: string; discord: string }[];
  region: string;
  mediaChannelName?: string;
  mediaChannelLink?: string;
  subscriberCount?: string;
  experience?: string;
  contactEmail: string;
  submissionDate: string;
  adminNotes?: string;
  imageUrl?: string;
  bannerUrl?: string;
}

export interface UserProfile {
  id: string;
  username: string;
  discordId: string;
  avatar: string;
  role: 'admin' | 'participant' | 'media';
  email?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  tag: 'info' | 'urgent' | 'update';
}
