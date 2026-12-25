// Central content file for MON-JAI-XI.
// Edit the data below to update the website. No component changes are needed.

import camatrixLogo from '../assets/sponsors/camatrix.jpeg';
import shadowTechxLogo from '../assets/sponsors/shadow-techx.jpeg';

export const BRANCHES = [
  { name: 'Pathsala Branch', city: 'Pathsala, Bajali', state: 'Assam', founded: '2019', players: 46 },
  { name: 'Haripur Branch', city: 'Haripur, Bajali', state: 'Assam', founded: '2020', players: 38 },
  { name: 'Nalbari Branch', city: 'Nalbari', state: 'Assam', founded: '2021', players: 42 },
  { name: 'Nalbari Junior Branch', city: 'Nalbari', state: 'Assam', founded: '2022', players: 36 },
  { name: 'Barkura Branch', city: 'Barkura, Nalbari', state: 'Assam', founded: '2021', players: 30 },
  { name: 'Adabari Branch', city: 'Adabari, Guwahati', state: 'Assam', founded: '2022', players: 40 },
  { name: 'Maligaon Branch', city: 'Maligaon, Guwahati', state: 'Assam', founded: '2022', players: 38 },
  { name: 'Shillong Branch', city: 'Shillong', state: 'Meghalaya', founded: '2023', players: 30 },
];

export const SPONSORS = [
  {
    name: 'Shadow Techx',
    role: 'Tech Partner',
    description:
      'Our technology partner. Shadow Techx builds and maintains the digital side of MON-JAI-XI.',
    logo: shadowTechxLogo,
    website: 'https://shadowtechx.vercel.app',
    tone: 'light',
  },
  {
    name: 'Camatrix',
    role: 'Upcoming Brand',
    description:
      'An upcoming brand and a proud supporter of MON-JAI-XI and its community work.',
    logo: camatrixLogo,
    website: '',
    tone: 'dark',
  },
];

export const MANAGEMENT = [
  {
    name: 'Rishav Kalita',
    role: 'Founder & CEO',
    initials: 'RK',
    bio: 'The vision behind MON-JAI-XI. Building a community where cricket, culture and education grow together.',
  },
  {
    name: 'Dikshu Suman',
    role: 'President',
    initials: 'DS',
    bio: 'Leads the organisation with discipline and a strong focus on youth development.',
  },
  {
    name: 'Rakesh Talukdar',
    role: 'HCP',
    initials: 'RT',
    bio: 'Drives people-first culture and keeps every branch connected as one family.',
  },
  {
    name: 'Milton Choudhury',
    role: 'CLO',
    initials: 'MC',
    bio: 'Guides the legal and compliance side so the community grows the right way.',
  },
  {
    name: 'Animesh Kalita',
    role: 'BDM',
    initials: 'AK',
    bio: 'Builds partnerships and opens new doors for the community across cities.',
  },
];

export const ADVISORS = [
  { name: 'Kuladweep Kalita', role: 'Advisor' },
  { name: 'Narayan Roy', role: 'Advisor' },
];

export const SUPPORT_STAFF = [
  {
    branch: 'Pathsala Branch',
    president: 'Abinash Sarma',
    secretary: 'Harsheet Das',
    secretaryLabel: 'Secretary & Incharge',
  },
  {
    branch: 'Patacharkuchi Branch',
    president: 'Ankur Das',
    secretary: 'Gunin Nath',
    secretaryLabel: 'Secretary',
  },
  {
    branch: 'Adabari-Maligaon Branch',
    president: 'Jonak Pritom Choudhury',
    secretary: 'Geetartha Deka',
    secretaryLabel: 'Secretary',
  },
];

// Player names, photos and match details below are sample content.
// Replace them with the real squad and fixtures.
// Player photos are in public/players/. To change a photo, replace the file
// with the same name, or edit the photo path below.

export const PLAYERS = [
  { name: 'Arnab Deka', role: 'Batter', tag: 'Captain', shirt: 7, photo: '/players/arnab-deka.jpg' },
  { name: 'Bishal Nath', role: 'All-Rounder', tag: 'Vice-Captain', shirt: 18, photo: '/players/bishal-nath.jpg' },
  { name: 'Rupam Kalita', role: 'Wicket-Keeper Batter', tag: '', shirt: 24, photo: '/players/rupam-kalita.jpg' },
  { name: 'Dhrubajyoti Sarma', role: 'Batter', tag: '', shirt: 11, photo: '/players/dhrubajyoti-sarma.jpg' },
  { name: 'Hirak Das', role: 'Batter', tag: '', shirt: 45, photo: '/players/hirak-das.jpg' },
  { name: 'Manash Baruah', role: 'All-Rounder', tag: '', shirt: 9, photo: '/players/manash-baruah.jpg' },
  { name: 'Pallab Talukdar', role: 'All-Rounder', tag: '', shirt: 33, photo: '/players/pallab-talukdar.jpg' },
  { name: 'Jayanta Roy', role: 'Fast Bowler', tag: '', shirt: 21, photo: '/players/jayanta-roy.jpg' },
  { name: 'Kaushik Choudhury', role: 'Fast Bowler', tag: '', shirt: 88, photo: '/players/kaushik-choudhury.jpg' },
  { name: 'Nayan Pathak', role: 'Spin Bowler', tag: '', shirt: 14, photo: '/players/nayan-pathak.jpg' },
  { name: 'Tridip Bora', role: 'Spin Bowler', tag: '', shirt: 56, photo: '/players/tridip-bora.jpg' },
  { name: 'Sahil Ahmed', role: 'Batter', tag: '', shirt: 3, photo: '/players/sahil-ahmed.jpg' },
  { name: 'Deepjyoti Bordoloi', role: 'All-Rounder', tag: '', shirt: 77, photo: '/players/deepjyoti-bordoloi.jpg' },
  { name: 'Abhijit Thakur', role: 'Fast Bowler', tag: '', shirt: 10, photo: '/players/abhijit-thakur.jpg' },
  { name: 'Utpal Deka', role: 'Wicket-Keeper', tag: '', shirt: 27, photo: '/players/utpal-deka.jpg' },
];

export const UPCOMING_MATCHES = [
  {
    date: '2027-01-10',
    time: '9:00 AM',
    title: 'MON-JAI-XI vs Nalbari Warriors',
    venue: 'Pathsala Sports Ground, Bajali',
    format: 'T20',
    type: 'League',
  },
  {
    date: '2027-01-17',
    time: '1:30 PM',
    title: 'MON-JAI-XI vs Guwahati Rising Stars',
    venue: 'Maligaon Stadium, Guwahati',
    format: 'T20',
    type: 'League',
  },
  {
    date: '2027-01-24',
    time: '10:00 AM',
    title: 'MON-JAI-XI vs Shillong XI',
    venue: 'Shillong Cricket Ground, Shillong',
    format: '40 Overs',
    type: 'Friendly',
  },
  {
    date: '2027-02-02',
    time: '9:30 AM',
    title: 'MON-JAI-XI vs Haripur Tigers',
    venue: 'Barkura Ground, Nalbari',
    format: 'T20',
    type: 'League',
  },
];

export const RESULTS = [
  {
    date: '2026-11-28',
    title: 'MON-JAI-XI vs Adabari XI',
    venue: 'Adabari Ground, Guwahati',
    format: 'T20',
    result: 'Won by 24 runs',
    outcome: 'win',
    summary: 'Arnab Deka 68 (41) · Kaushik Choudhury 3/18',
  },
  {
    date: '2026-11-15',
    title: 'MON-JAI-XI vs Nalbari Warriors',
    venue: 'Nalbari College Ground',
    format: 'T20',
    result: 'Won by 6 wickets',
    outcome: 'win',
    summary: 'Bishal Nath 52* (34) · Nayan Pathak 2/21',
  },
  {
    date: '2026-10-30',
    title: 'MON-JAI-XI vs Shillong XI',
    venue: 'Shillong Cricket Ground',
    format: '40 Overs',
    result: 'Lost by 12 runs',
    outcome: 'loss',
    summary: 'Hirak Das 44 (58) · Jayanta Roy 3/32',
  },
  {
    date: '2026-10-12',
    title: 'MON-JAI-XI vs Pathsala Stars',
    venue: 'Pathsala Sports Ground',
    format: 'T20',
    result: 'Won by 31 runs',
    outcome: 'win',
    summary: 'Pallab Talukdar 47 (29) · Tridip Bora 4/15',
  },
  {
    date: '2026-09-26',
    title: 'MON-JAI-XI vs Haripur Tigers',
    venue: 'Haripur Ground, Bajali',
    format: 'T20',
    result: 'Match tied',
    outcome: 'tie',
    summary: 'Rupam Kalita 61 (45) · Abhijit Thakur 2/24',
  },
];

export const STATS = [
  { value: 8, suffix: '', label: 'Branches' },
  { value: 300, suffix: '+', label: 'Players' },
  { value: 45, suffix: '+', label: 'Trophies & Titles' },
  { value: 200, suffix: '+', label: 'Matches Played' },
];

export const PILLARS = [
  {
    title: 'Cricket',
    text: 'Competitive tournaments, coaching camps and a platform for hidden talent from every corner of Assam.',
  },
  {
    title: 'Culture',
    text: 'Bihu, Bhaona, music and local traditions stay alive through every community programme we run.',
  },
  {
    title: 'Education',
    text: 'Scholarship exams and study support for young players, because talent also needs a strong classroom.',
  },
  {
    title: 'Community',
    text: 'In floods, in loss and in hard times, we stand with our people first.'
  },
];

export const ACHIEVEMENTS = [
  { year: '2026', title: 'Bajali Premier League', detail: 'Champions' },
  { year: '2025', title: 'Pathsala Night Cricket Cup', detail: 'Champions' },
  { year: '2025', title: 'Guwahati Community Trophy', detail: 'Runners-up' },
  { year: '2024', title: 'Nalbari District Cup', detail: 'Champions' },
];

export const CONTACT = {
  email: 'monjaixi@gmail.com',
  location: 'Pathsala, Bajali, Assam, India',
};
