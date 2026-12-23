export type EventStatus = "Published" | "Pilot" | "Draft" | "Completed";
export type WalkVisibility = "community" | "private";

export interface EventPrayerNote {
  id: string;
  author: string;
  coordLabel: string;
  note: string;
  time: string;
}

export interface EventRegistrationRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  passTier: "Walker Pass" | "Steward Pass" | "Group Lead";
  attenderCount: number;
  notes: string;
  status: "Checked In" | "Confirmed" | "Pending";
  registeredAt: string;
}

export interface WalkEventDetail {
  id: string;
  day: number;
  title: string;
  subtitle: string;
  buttonText: string;
  imageSrc: string;
  tiltAngle: number;
  church: string;
  city: string;
  dateLabel: string;
  timeRange: string;
  duration: string;
  registered: number;
  capacity: number;
  spotsLeft: number;
  attendingDisplay: string;
  status: EventStatus;
  hostName: string;
  hostRole: string;
  shortLocation: string;
  fullAddress: string;
  centerLat: number;
  centerLng: number;
  coveredCoordinates: [number, number][];
  coveredDistanceKm: number;
  totalCoverageKm: number;
  visibility: WalkVisibility;
  aboutParagraphs: string[];
  moments: string[];
  prayerNotes: EventPrayerNote[];
  registrations: EventRegistrationRecord[];
}

export const DEMO_EVENTS: WalkEventDetail[] = [
  {
    id: "evt-1",
    day: 27,
    title: "East London Dawn Walk",
    subtitle: "Map every block together on a 5.4 km community prayer stride",
    buttonText: "Join coverage",
    imageSrc: "/images/features/map.png",
    tiltAngle: -0.04,
    church: "Grace City Church",
    city: "London, UK",
    dateLabel: "Sat, Dec 27, 2026",
    timeRange: "06:30 AM – 08:00 AM GMT",
    duration: "1.5h",
    registered: 142,
    capacity: 180,
    spotsLeft: 38,
    attendingDisplay: "140+",
    status: "Published",
    hostName: "Hannah George",
    hostRole: "Grace City Coordinator",
    shortLocation: "Stratford Town Hall",
    fullAddress: "29 Broadway, Stratford, London E15 4BQ, UK",
    centerLat: 51.5416,
    centerLng: -0.0022,
    coveredCoordinates: [
      [-0.0085, 51.5392],
      [-0.0042, 51.5411],
      [-0.0012, 51.5435],
      [0.0038, 51.5448],
      [0.0072, 51.5421],
    ],
    coveredDistanceKm: 5.4,
    totalCoverageKm: 18.6,
    visibility: "community",
    aboutParagraphs: [
      "Join Grace City Church at sunrise as we walk and pray street-by-street from Stratford Town Hall through Hackney Wick to Victoria Park.",
      "Every walker's personal GPS trail remains encrypted by default while contributing to the shared neighborhood coverage ring.",
    ],
    moments: [
      "/images/features/map.png",
      "/images/features/share.png",
      "/images/pill-streak-1.jpg",
    ],
    prayerNotes: [
      {
        id: "pn-1",
        author: "Hannah George",
        coordLabel: "51.5411, -0.0042",
        note: "Prayed for local schools and families along Stratford High Street.",
        time: "06:48 AM",
      },
      {
        id: "pn-2",
        author: "Caleb Foster",
        coordLabel: "51.5448, 0.0038",
        note: "Blessing over Hackney Wick studios and community centers.",
        time: "07:15 AM",
      },
    ],
    registrations: [
      {
        id: "reg-101",
        fullName: "Hannah George",
        email: "hannah.g@gracecity.org.uk",
        phone: "+44 7700 900112",
        passTier: "Group Lead",
        attenderCount: 4,
        notes: "Bringing printed steward checkpoint cards.",
        status: "Checked In",
        registeredAt: "Dec 18, 2026",
      },
      {
        id: "reg-102",
        fullName: "Oliver Grant",
        email: "oliver.grant@example.co.uk",
        phone: "+44 7700 900348",
        passTier: "Walker Pass",
        attenderCount: 2,
        notes: "Walking with small group from Hackney.",
        status: "Confirmed",
        registeredAt: "Dec 19, 2026",
      },
      {
        id: "reg-103",
        fullName: "Amelia Patel",
        email: "amelia.p@gracecity.org.uk",
        phone: "+44 7700 900891",
        passTier: "Steward Pass",
        attenderCount: 1,
        notes: "Checkpoint 2 coffee & water station.",
        status: "Confirmed",
        registeredAt: "Dec 21, 2026",
      },
    ],
  },
  {
    id: "evt-2",
    day: 28,
    title: "Kochi Harbor Evening Walk",
    subtitle: "Map every block together on a 4.8 km harborfront prayer loop",
    buttonText: "Claim spot",
    imageSrc: "/images/features/share.png",
    tiltAngle: 0.03,
    church: "New Hope Fellowship",
    city: "Kochi, IN",
    dateLabel: "Sun, Dec 28, 2026",
    timeRange: "05:45 PM – 07:15 PM IST",
    duration: "1.5h",
    registered: 138,
    capacity: 160,
    spotsLeft: 22,
    attendingDisplay: "135+",
    status: "Pilot",
    hostName: "Sarah Thomas",
    hostRole: "New Hope Pilot Lead",
    shortLocation: "Marine Drive Walkway",
    fullAddress: "Marine Drive Promenade, Ernakulam, Kochi 682031, India",
    centerLat: 9.9772,
    centerLng: 76.2755,
    coveredCoordinates: [
      [76.2712, 9.9738],
      [76.2741, 9.9765],
      [76.2768, 9.9794],
      [76.2792, 9.9762],
      [76.2712, 9.9738],
    ],
    coveredDistanceKm: 4.8,
    totalCoverageKm: 15.2,
    visibility: "community",
    aboutParagraphs: [
      "An evening prayer walk along Kochi's Marine Drive and Broadway corridors with New Hope Fellowship.",
      "Includes live scripture reflections at three harbor checkpoints and automated group attendance check-ins.",
    ],
    moments: [
      "/images/features/share.png",
      "/images/features/map.png",
      "/images/pill-streak-2.jpg",
    ],
    prayerNotes: [
      {
        id: "pn-3",
        author: "Sarah Thomas",
        coordLabel: "9.9765, 76.2741",
        note: "Prayed for harbor workers and local shopkeepers.",
        time: "06:10 PM",
      },
    ],
    registrations: [
      {
        id: "reg-201",
        fullName: "Samuel Varghese",
        email: "samuel.v@newhopekochi.in",
        phone: "+91 98470 11223",
        passTier: "Steward Pass",
        attenderCount: 3,
        notes: "Leading Marine Drive group B.",
        status: "Checked In",
        registeredAt: "Dec 20, 2026",
      },
      {
        id: "reg-202",
        fullName: "Priya Menon",
        email: "priya.menon@newhopekochi.in",
        phone: "+91 98470 44556",
        passTier: "Walker Pass",
        attenderCount: 2,
        notes: "",
        status: "Pending",
        registeredAt: "Dec 22, 2026",
      },
    ],
  },
  {
    id: "evt-3",
    day: 30,
    title: "Austin Unity Mile",
    subtitle: "3.2 km downtown & Lady Bird Lake community prayer walk",
    buttonText: "Join coverage",
    imageSrc: "/images/features/leaderboard.png",
    tiltAngle: -0.02,
    church: "Hill Country Chapel",
    city: "Austin, US",
    dateLabel: "Tue, Dec 30, 2026",
    timeRange: "07:00 AM – 08:15 AM CST",
    duration: "1.25h",
    registered: 118,
    capacity: 120,
    spotsLeft: 2,
    attendingDisplay: "115+",
    status: "Published",
    hostName: "Marcus Reed",
    hostRole: "Austin Group Host",
    shortLocation: "Congress Ave Bridge",
    fullAddress: "100 S Congress Ave, Austin, TX 78704, USA",
    centerLat: 30.2618,
    centerLng: -97.7452,
    coveredCoordinates: [
      [-97.7485, 30.2602],
      [-97.7452, 30.2618],
      [-97.7421, 30.2634],
      [-97.7398, 30.2611],
    ],
    coveredDistanceKm: 3.2,
    totalCoverageKm: 11.4,
    visibility: "community",
    aboutParagraphs: [
      "Morning prayer stride starting at Congress Avenue Bridge and looping along Lady Bird Lake Trail.",
    ],
    moments: ["/images/features/leaderboard.png", "/images/features/qoute.png"],
    prayerNotes: [],
    registrations: [
      {
        id: "reg-301",
        fullName: "Marcus Reed",
        email: "marcus@hillcountryaustin.org",
        phone: "+1 512-555-0148",
        passTier: "Group Lead",
        attenderCount: 5,
        notes: "Bringing hydration pack.",
        status: "Checked In",
        registeredAt: "Dec 17, 2026",
      },
    ],
  },
  {
    id: "evt-4",
    day: 1,
    title: "Berlin New Year Prayer Watch",
    subtitle: "4.1 km city-center prayer stride across Mitte",
    buttonText: "Claim spot",
    imageSrc: "/images/features/qoute.png",
    tiltAngle: 0.04,
    church: "Mitte Prayer Network",
    city: "Berlin, DE",
    dateLabel: "Thu, Jan 01, 2027",
    timeRange: "08:00 AM – 09:30 AM CET",
    duration: "1.5h",
    registered: 64,
    capacity: 100,
    spotsLeft: 36,
    attendingDisplay: "60+",
    status: "Pilot",
    hostName: "Lukas Weber",
    hostRole: "Berlin Coordinator",
    shortLocation: "Alexanderplatz Fountain",
    fullAddress: "Alexanderplatz 1, 10178 Berlin, Germany",
    centerLat: 52.5219,
    centerLng: 13.4132,
    coveredCoordinates: [
      [13.4132, 52.5219],
      [13.4048, 52.5205],
      [13.3951, 52.5178],
      [13.3777, 52.5163],
    ],
    coveredDistanceKm: 4.1,
    totalCoverageKm: 9.8,
    visibility: "community",
    aboutParagraphs: [
      "Start the New Year walking and praying from Alexanderplatz through Unter den Linden to Tiergarten.",
    ],
    moments: ["/images/features/qoute.png", "/images/features/map.png"],
    prayerNotes: [],
    registrations: [],
  },
  {
    id: "evt-5",
    day: 10,
    title: "Manchester Campus Outreach Walk",
    subtitle: "3.8 km university corridor prayer & outreach walk",
    buttonText: "Join coverage",
    imageSrc: "/images/pill-streak-1.jpg",
    tiltAngle: -0.03,
    church: "Grace City Church",
    city: "Manchester, UK",
    dateLabel: "Sat, Jan 10, 2027",
    timeRange: "09:00 AM – 10:30 AM GMT",
    duration: "1.5h",
    registered: 24,
    capacity: 90,
    spotsLeft: 66,
    attendingDisplay: "20+",
    status: "Draft",
    hostName: "Hannah Brooks",
    hostRole: "Campus Steward",
    shortLocation: "Oxford Road Corridor",
    fullAddress: "Oxford Rd, Manchester M13 9PL, UK",
    centerLat: 53.4668,
    centerLng: -2.2339,
    coveredCoordinates: [
      [-2.2339, 53.4668],
      [-2.2371, 53.4712],
      [-2.2422, 53.4775],
    ],
    coveredDistanceKm: 3.8,
    totalCoverageKm: 3.8,
    visibility: "private",
    aboutParagraphs: [
      "Campus fellowship walk along Oxford Road praying for students and faculty.",
    ],
    moments: ["/images/pill-streak-1.jpg"],
    prayerNotes: [],
    registrations: [],
  },
  {
    id: "evt-6",
    day: 22,
    title: "Advent Street Prayer Walk",
    subtitle: "4.5 km completed Advent route across Ernakulam",
    buttonText: "View recap",
    imageSrc: "/images/pill-streak-2.jpg",
    tiltAngle: 0.02,
    church: "New Hope Fellowship",
    city: "Kochi, IN",
    dateLabel: "Sun, Dec 22, 2026",
    timeRange: "06:00 PM – 07:30 PM IST",
    duration: "1.5h",
    registered: 126,
    capacity: 140,
    spotsLeft: 14,
    attendingDisplay: "125+",
    status: "Completed",
    hostName: "Sarah Thomas",
    hostRole: "New Hope Pilot Lead",
    shortLocation: "Subhash Park Gate",
    fullAddress: "Park Ave, Marine Drive, Ernakulam, Kochi 682011, India",
    centerLat: 9.9701,
    centerLng: 76.2784,
    coveredCoordinates: [
      [76.2784, 9.9701],
      [76.2835, 9.9718],
      [76.2861, 9.9682],
      [76.2784, 9.9701],
    ],
    coveredDistanceKm: 4.5,
    totalCoverageKm: 14.0,
    visibility: "community",
    aboutParagraphs: [
      "Completed Advent prayer walk across Ernakulam South and MG Road with 126 confirmed walkers.",
    ],
    moments: ["/images/pill-streak-2.jpg", "/images/features/share.png"],
    prayerNotes: [],
    registrations: [],
  },
];
