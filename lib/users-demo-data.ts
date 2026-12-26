export type UserRole =
  | "Pro Walker"
  | "Pilot Walker"
  | "Church Member"
  | "Group Host";

export type UserStatus = "Active" | "Invited" | "Suspended";

export interface UserWalkLog {
  id: string;
  title: string;
  date: string;
  distanceKm: number;
  steps: number;
  duration: string;
  visibility: "community" | "private";
}

export interface UserActivityLog {
  id: string;
  action: string;
  target: string;
  time: string;
}

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  bio: string;
  avatarGradient: string;
  role: UserRole;
  churchGroup: string;
  city: string;
  twoFactor: boolean;
  status: UserStatus;
  walksCompleted: number;
  totalSteps: number;
  streakDays: number;
  coverageKm: number;
  dailyStepGoal: number;
  lastActive: string;
  joinedAt: string;
  recentWalks: UserWalkLog[];
  activityLogs: UserActivityLog[];
}

export const INITIAL_USERS: AdminUserRecord[] = [
  {
    id: "usr-1",
    name: "Daniel Mathews",
    email: "daniel@revivalsteps.com",
    phone: "+44 7700 900101",
    bio: "Lead pilot coordinator overseeing London, Kochi, Austin, and Berlin prayer walk networks.",
    avatarGradient: "from-indigo-400 via-blue-500 to-sky-400",
    role: "Group Host",
    churchGroup: "All Groups · Pilot 1",
    city: "London, UK",
    twoFactor: true,
    status: "Active",
    walksCompleted: 48,
    totalSteps: 412800,
    streakDays: 19,
    coverageKm: 186.4,
    dailyStepGoal: 8000,
    lastActive: "Online now",
    joinedAt: "Jan 12, 2026",
    recentWalks: [
      {
        id: "uw-1",
        title: "East London Dawn Walk",
        date: "Dec 22, 2026",
        distanceKm: 5.4,
        steps: 7840,
        duration: "1h 12m",
        visibility: "community",
      },
      {
        id: "uw-2",
        title: "Hackney Morning Prayer Loop",
        date: "Dec 20, 2026",
        distanceKm: 4.2,
        steps: 6120,
        duration: "54m",
        visibility: "private",
      },
    ],
    activityLogs: [
      {
        id: "ua-1",
        action: "Updated daily step goal default",
        target: "8,000 steps / day",
        time: "12 min ago",
      },
      {
        id: "ua-2",
        action: "Exported Pilot 1 attendance report",
        target: "Last 30 Days CSV",
        time: "3 hrs ago",
      },
    ],
  },
  {
    id: "usr-2",
    name: "Sarah Thomas",
    email: "sarah@revivalsteps.com",
    phone: "+91 98470 11200",
    bio: "Kochi Harbor prayer walk organizer and scripture reflection curator.",
    avatarGradient: "from-rose-400 via-fuchsia-500 to-indigo-500",
    role: "Pro Walker",
    churchGroup: "New Hope Fellowship",
    city: "Kochi, IN",
    twoFactor: true,
    status: "Active",
    walksCompleted: 34,
    totalSteps: 298400,
    streakDays: 14,
    coverageKm: 142.8,
    dailyStepGoal: 8500,
    lastActive: "8 min ago",
    joinedAt: "Feb 04, 2026",
    recentWalks: [
      {
        id: "uw-3",
        title: "Advent Street Prayer Walk",
        date: "Dec 22, 2026",
        distanceKm: 4.5,
        steps: 6900,
        duration: "1h 05m",
        visibility: "community",
      },
    ],
    activityLogs: [
      {
        id: "ua-3",
        action: "Synced Kochi Harbor QR check-ins",
        target: "38 / 42 walkers",
        time: "34 min ago",
      },
    ],
  },
  {
    id: "usr-3",
    name: "Hannah George",
    email: "hannah.g@gracecity.org.uk",
    phone: "+44 7700 900112",
    bio: "Grace City Church walker & East London neighborhood steward.",
    avatarGradient: "from-amber-400 via-orange-400 to-rose-400",
    role: "Pilot Walker",
    churchGroup: "Grace City Church",
    city: "London, UK",
    twoFactor: true,
    status: "Active",
    walksCompleted: 29,
    totalSteps: 241500,
    streakDays: 11,
    coverageKm: 118.2,
    dailyStepGoal: 7500,
    lastActive: "19 min ago",
    joinedAt: "Feb 18, 2026",
    recentWalks: [
      {
        id: "uw-4",
        title: "Stratford High Street Prayer",
        date: "Dec 21, 2026",
        distanceKm: 3.9,
        steps: 5640,
        duration: "48m",
        visibility: "community",
      },
    ],
    activityLogs: [
      {
        id: "ua-4",
        action: "Updated East London Dawn Walk checkpoints",
        target: "Stratford -> Hackney",
        time: "1 hr ago",
      },
    ],
  },
  {
    id: "usr-4",
    name: "Marcus Reed",
    email: "marcus@hillcountryaustin.org",
    phone: "+1 512-555-0148",
    bio: "Austin Unity Mile host and morning prayer group walker.",
    avatarGradient: "from-emerald-400 via-teal-500 to-sky-500",
    role: "Pro Walker",
    churchGroup: "Hill Country Chapel",
    city: "Austin, US",
    twoFactor: true,
    status: "Active",
    walksCompleted: 22,
    totalSteps: 189200,
    streakDays: 9,
    coverageKm: 91.5,
    dailyStepGoal: 8000,
    lastActive: "1 hr ago",
    joinedAt: "Mar 03, 2026",
    recentWalks: [],
    activityLogs: [
      {
        id: "ua-5",
        action: "Requested capacity increase",
        target: "Austin Unity Mile",
        time: "3 hrs ago",
      },
    ],
  },
  {
    id: "usr-5",
    name: "Hannah Brooks",
    email: "hannah@revivalsteps.com",
    phone: "+44 7700 900441",
    bio: "Manchester campus outreach walker and member onboarding helper.",
    avatarGradient: "from-violet-400 via-purple-500 to-indigo-500",
    role: "Church Member",
    churchGroup: "All Groups · Pilot 1",
    city: "Manchester, UK",
    twoFactor: false,
    status: "Active",
    walksCompleted: 14,
    totalSteps: 112000,
    streakDays: 5,
    coverageKm: 54.0,
    dailyStepGoal: 6500,
    lastActive: "22 min ago",
    joinedAt: "Mar 19, 2026",
    recentWalks: [],
    activityLogs: [],
  },
  {
    id: "usr-6",
    name: "Lukas Weber",
    email: "lukas@mitteprayer.de",
    phone: "+49 170 5550192",
    bio: "Berlin Mitte Prayer Network walker tracking city-center street coverage.",
    avatarGradient: "from-sky-400 via-indigo-400 to-violet-500",
    role: "Pilot Walker",
    churchGroup: "Mitte Prayer Network",
    city: "Berlin, DE",
    twoFactor: true,
    status: "Active",
    walksCompleted: 19,
    totalSteps: 164800,
    streakDays: 8,
    coverageKm: 79.3,
    dailyStepGoal: 8000,
    lastActive: "3 hrs ago",
    joinedAt: "Apr 07, 2026",
    recentWalks: [],
    activityLogs: [],
  },
  {
    id: "usr-7",
    name: "Priya Menon",
    email: "priya.menon@newhopekochi.in",
    phone: "+91 98470 44556",
    bio: "Invited member of New Hope Fellowship Kochi evening prayer cohort.",
    avatarGradient: "from-pink-400 via-rose-400 to-amber-300",
    role: "Church Member",
    churchGroup: "New Hope Fellowship",
    city: "Kochi, IN",
    twoFactor: false,
    status: "Invited",
    walksCompleted: 0,
    totalSteps: 0,
    streakDays: 0,
    coverageKm: 0,
    dailyStepGoal: 7000,
    lastActive: "Invite sent 2d ago",
    joinedAt: "Dec 21, 2026",
    recentWalks: [],
    activityLogs: [],
  },
  {
    id: "usr-8",
    name: "Caleb Foster",
    email: "caleb@gracecity.org.uk",
    phone: "+44 7700 900772",
    bio: "Inactive member account paused after autumn cohort.",
    avatarGradient: "from-zinc-400 via-slate-500 to-zinc-600",
    role: "Church Member",
    churchGroup: "Grace City Church",
    city: "London, UK",
    twoFactor: false,
    status: "Suspended",
    walksCompleted: 6,
    totalSteps: 42300,
    streakDays: 0,
    coverageKm: 19.4,
    dailyStepGoal: 6000,
    lastActive: "Nov 14, 2026",
    joinedAt: "May 11, 2026",
    recentWalks: [],
    activityLogs: [],
  },
];
