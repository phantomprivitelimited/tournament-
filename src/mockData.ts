import { Registration, Announcement, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_discord_789123',
  username: 'ShadowGamer',
  discordId: 'ShadowGamer#0007',
  avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
  role: 'participant',
  email: 'shadow@example.com',
};

export const ADMIN_USER: UserProfile = {
  id: 'usr_admin_001',
  username: 'HeadsteelOwner',
  discordId: 'HeadsteelOfficial#1337',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  role: 'admin',
  email: 'admin@headsteel.gg',
};

export const MEDIA_USER: UserProfile = {
  id: 'usr_media_sk_01',
  username: 'SK Solo G',
  discordId: 'SKSoloG#9999',
  avatar: '/assets/aistudio/image_ffa653c7.png',
  role: 'media',
  email: 'sksolog@media.gg',
};

export const INITIAL_REGISTRATIONS: Registration[] = [
  {
    id: 'reg_001',
    userId: 'usr_media_sk_01',
    type: 'media',
    status: 'approved',
    captainIgn: 'SKSoloG_Live',
    captainDiscord: 'SKSoloG#9999',
    region: 'Global / ASIA',
    mediaChannelName: 'SK Solo G Official',
    mediaChannelLink: 'https://www.youtube.com/@sk_solo_g',
    subscriberCount: '150K+ Subs',
    experience: 'Official Media Partner for Headsteel Season 1. Live streaming finals and interviews.',
    contactEmail: 'sksolog@media.gg',
    submissionDate: '2026-12-15 14:20',
    adminNotes: 'Key Media Partner. Priority access granted.',
    imageUrl: '/assets/aistudio/image_ffa653c7.png',
  },
  {
    id: 'reg_002',
    userId: 'usr_team_02',
    type: 'team',
    status: 'approved',
    teamName: 'Netherite Syndicate',
    captainIgn: 'BlazeSlayer99',
    captainDiscord: 'Blaze#4321',
    members: [
      { ign: 'DiamondPvP', discord: 'Diamond#1111' },
      { ign: 'EnderDragonX', discord: 'Ender#2222' },
      { ign: 'ShieldMaster', discord: 'Shield#3333' },
    ],
    region: 'ASIA (Mumbai / Singapore)',
    contactEmail: 'netherite@syndicate.gg',
    submissionDate: '2026-12-18 09:15',
    adminNotes: 'Verified squad with previous tournament wins.',
  },
  {
    id: 'reg_003',
    userId: 'usr_team_03',
    type: 'team',
    status: 'approved',
    teamName: 'Pixel Vanguards',
    captainIgn: 'VanguardKing',
    captainDiscord: 'Vanguard#8888',
    members: [
      { ign: 'AxeWarrior', discord: 'Axe#4444' },
      { ign: 'BowSniper', discord: 'Sniper#5555' },
    ],
    region: 'EU (Frankfurt)',
    contactEmail: 'vanguards@pixel.net',
    submissionDate: '2026-12-20 18:40',
  },
  {
    id: 'reg_004',
    userId: 'usr_solo_01',
    type: 'solo',
    status: 'approved',
    captainIgn: 'LoneWolf_MC',
    captainDiscord: 'LoneWolf#1234',
    region: 'NA East',
    experience: 'Ranked Top 50 in HC UHC Series 4.',
    contactEmail: 'lonewolf@gmail.com',
    submissionDate: '2026-12-21 11:10',
    adminNotes: 'Assigned to Solo Queue Pool B.',
  },
  {
    id: 'reg_005',
    userId: 'usr_team_05',
    type: 'team',
    status: 'pending',
    teamName: 'Void Walkers',
    captainIgn: 'VoidMaster',
    captainDiscord: 'Void#9991',
    members: [
      { ign: 'ShadowStep', discord: 'Shadow#9992' },
      { ign: 'PhantomEye', discord: 'Phantom#9993' },
    ],
    region: 'ASIA',
    contactEmail: 'void@walkers.gg',
    submissionDate: '2026-12-28 22:05',
  },
  {
    id: 'reg_006',
    userId: 'usr_solo_02',
    type: 'solo',
    status: 'waitlist',
    captainIgn: 'CraftingGod',
    captainDiscord: 'God#7777',
    region: 'EU',
    experience: 'Casual HC player.',
    contactEmail: 'god@craft.io',
    submissionDate: '2026-12-29 08:30',
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann_1',
    title: 'Headsteel Season 1 Announced! $10,000 Prize Pool',
    content: 'Applications are now open for teams and solo players. Secure your spot before slots fill up!',
    date: 'Dec 28, 2026',
    tag: 'info',
  },
  {
    id: 'ann_2',
    title: 'Media Partner Spotlight: SK Solo G',
    content: 'We are thrilled to welcome SK Solo G as our Official Media Partner for Headsteel Season 1! Catch exclusive livestreams on https://www.youtube.com/@sk_solo_g.',
    date: 'Dec 26, 2026',
    tag: 'update',
  },
  {
    id: 'ann_3',
    title: 'Discord Verification Required',
    content: 'All participants must join our official Discord server and link their accounts to receive match coordinates and voice channel permissions.',
    date: 'Dec 24, 2026',
    tag: 'urgent',
  }
];
