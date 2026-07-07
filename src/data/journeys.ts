// ─── Journey Data ──────────────────────────────────────────────────────────

export type TransportMode = 'train' | 'bus' | 'cab' | 'metro';

export interface Stop {
  name: string;
  time: string;
  platform?: string;
  passed: boolean;
}

export interface JourneyOption {
  id: string;
  type: TransportMode;
  name: string;
  operator: string;
  operatorCode: string;
  price: number;
  duration: string;
  durationMinutes: number;
  departs: string;
  arrival: string;
  onTime: number;
  rating: number;
  ratingCount: number;
  comfort: number;
  eco: number;
  co2: number;
  crowd: 'Low' | 'Moderate' | 'High';
  safety: number;
  accessibility: boolean;
  tag: 'AI Recommended' | 'Fastest' | 'Cheapest' | 'Safest' | 'Comfort Pick' | 'Eco Pick';
  tagColor: string;
  features: string[];
  color: string;
  gradient: string;
  seats: string;
  seatsCount: number;
  seatsProb: number;
  safetyScore: number;
  wifi: boolean;
  toilet: boolean;
  charging: boolean;
  delayProb: string;
  operatorRating: number;
  womenSafetyScore: number;
  stops: Stop[];
  fareBreakdown: { label: string; amount: number }[];
}

export const JOURNEY_OPTIONS: JourneyOption[] = [
  {
    id: 'train_shatabdi',
    type: 'train',
    name: 'Shatabdi Express (12002)',
    operator: 'Indian Railways',
    operatorCode: 'IR',
    price: 615,
    duration: '3h 15m',
    durationMinutes: 195,
    departs: '06:00 AM',
    arrival: '09:15 AM',
    onTime: 98,
    rating: 4.6,
    ratingCount: 12840,
    comfort: 88,
    eco: 92,
    co2: 4.8,
    crowd: 'Moderate',
    safety: 96,
    accessibility: true,
    tag: 'AI Recommended',
    tagColor: 'blue',
    features: ['AC Chair Car', 'Pantry Car', 'WiFi', 'Charging Ports', "Women's Coach", 'Wheelchair Accessible'],
    color: '#2563EB',
    gradient: 'from-blue-600 to-blue-800',
    seats: '42 seats left',
    seatsCount: 42,
    seatsProb: 94,
    safetyScore: 96,
    wifi: true,
    toilet: true,
    charging: true,
    delayProb: 'On time (98% probability)',
    operatorRating: 4.5,
    womenSafetyScore: 97,
    stops: [
      { name: 'Pune Junction', time: '06:00 AM', platform: 'Platform 3', passed: true },
      { name: 'Lonavala', time: '06:52 AM', platform: 'Platform 1', passed: true },
      { name: 'Kalyan', time: '08:10 AM', platform: 'Platform 4', passed: false },
      { name: 'Dadar', time: '08:48 AM', platform: 'Platform 5', passed: false },
      { name: 'CSMT Mumbai', time: '09:15 AM', platform: 'Platform 9', passed: false },
    ],
    fareBreakdown: [
      { label: 'Base Fare', amount: 480 },
      { label: 'Reservation Charge', amount: 40 },
      { label: 'Superfast Charge', amount: 45 },
      { label: 'GST (5%)', amount: 50 },
    ],
  },
  {
    id: 'train_deccan',
    type: 'train',
    name: 'Deccan Queen Express',
    operator: 'Indian Railways',
    operatorCode: 'IR',
    price: 380,
    duration: '3h 30m',
    durationMinutes: 210,
    departs: '07:15 AM',
    arrival: '10:45 AM',
    onTime: 92,
    rating: 4.3,
    ratingCount: 8920,
    comfort: 75,
    eco: 92,
    co2: 4.8,
    crowd: 'High',
    safety: 90,
    accessibility: false,
    tag: 'Cheapest',
    tagColor: 'green',
    features: ['Second Seating', 'Pantry Service', 'Charging Ports', "Women's Coach"],
    color: '#10B981',
    gradient: 'from-emerald-600 to-green-700',
    seats: 'WL 3 (Waitlisted)',
    seatsCount: 0,
    seatsProb: 72,
    safetyScore: 90,
    wifi: false,
    toilet: true,
    charging: true,
    delayProb: '5m delay likely',
    operatorRating: 4.2,
    womenSafetyScore: 93,
    stops: [
      { name: 'Pune Junction', time: '07:15 AM', platform: 'Platform 1', passed: true },
      { name: 'Shivajinagar', time: '07:22 AM', platform: 'Platform 2', passed: true },
      { name: 'Khadki', time: '07:30 AM', platform: 'Platform 1', passed: false },
      { name: 'Lonavala', time: '08:30 AM', platform: 'Platform 1', passed: false },
      { name: 'Karjat', time: '09:20 AM', platform: 'Platform 2', passed: false },
      { name: 'CSMT Mumbai', time: '10:45 AM', platform: 'Platform 6', passed: false },
    ],
    fareBreakdown: [
      { label: 'Base Fare', amount: 300 },
      { label: 'Reservation Charge', amount: 40 },
      { label: 'GST (5%)', amount: 40 },
    ],
  },
  {
    id: 'bus_shivneri',
    type: 'bus',
    name: 'MSRTC Shivneri AC',
    operator: 'Maharashtra Government',
    operatorCode: 'MSRTC',
    price: 280,
    duration: '4h 00m',
    durationMinutes: 240,
    departs: '07:00 AM',
    arrival: '11:00 AM',
    onTime: 85,
    rating: 4.2,
    ratingCount: 5640,
    comfort: 78,
    eco: 85,
    co2: 8.2,
    crowd: 'Low',
    safety: 95,
    accessibility: false,
    tag: 'Safest',
    tagColor: 'purple',
    features: ['AC Sleeper', 'GPS Tracked', "Women's Security Shield", 'Emergency SOS', 'CCTV'],
    color: '#8B5CF6',
    gradient: 'from-violet-600 to-purple-700',
    seats: '18 seats left',
    seatsCount: 18,
    seatsProb: 100,
    safetyScore: 95,
    wifi: false,
    toilet: false,
    charging: true,
    delayProb: '10m delay forecast (Traffic)',
    operatorRating: 4.1,
    womenSafetyScore: 96,
    stops: [
      { name: 'Pune Swargate', time: '07:00 AM', passed: true },
      { name: 'Pune University', time: '07:25 AM', passed: false },
      { name: 'Lonavala', time: '09:10 AM', passed: false },
      { name: 'Khopoli', time: '09:55 AM', passed: false },
      { name: 'Mumbai Dadar', time: '10:40 AM', passed: false },
      { name: 'Mumbai CBS', time: '11:00 AM', passed: false },
    ],
    fareBreakdown: [
      { label: 'Base Fare', amount: 250 },
      { label: 'AC Surcharge', amount: 20 },
      { label: 'GST (5%)', amount: 10 },
    ],
  },
  {
    id: 'bus_purple',
    type: 'bus',
    name: 'Purple Travels Multi-Axle',
    operator: 'Purple Travels (Private)',
    operatorCode: 'PT',
    price: 490,
    duration: '3h 50m',
    durationMinutes: 230,
    departs: '08:30 AM',
    arrival: '12:20 PM',
    onTime: 82,
    rating: 4.0,
    ratingCount: 3210,
    comfort: 85,
    eco: 78,
    co2: 9.5,
    crowd: 'Moderate',
    safety: 82,
    accessibility: false,
    tag: 'Comfort Pick',
    tagColor: 'cyan',
    features: ['2+1 Premium Seats', 'WiFi', 'Charging Ports', 'CCTV', 'Reading Light'],
    color: '#22D3EE',
    gradient: 'from-cyan-500 to-sky-600',
    seats: '12 seats left',
    seatsCount: 12,
    seatsProb: 100,
    safetyScore: 82,
    wifi: true,
    toilet: false,
    charging: true,
    delayProb: '15m delay forecast',
    operatorRating: 3.9,
    womenSafetyScore: 84,
    stops: [
      { name: 'Pune Shivajinagar', time: '08:30 AM', passed: false },
      { name: 'Wakad', time: '08:55 AM', passed: false },
      { name: 'Mumbai Borivali', time: '11:45 AM', passed: false },
      { name: 'Mumbai Dadar', time: '12:05 PM', passed: false },
      { name: 'Mumbai CST', time: '12:20 PM', passed: false },
    ],
    fareBreakdown: [
      { label: 'Base Fare', amount: 430 },
      { label: 'GST (12%)', amount: 60 },
    ],
  },
  {
    id: 'cab_ola',
    type: 'cab',
    name: 'Ola Intercity Prime',
    operator: 'Ola Mobility',
    operatorCode: 'OLA',
    price: 1850,
    duration: '3h 00m',
    durationMinutes: 180,
    departs: 'Flexible (On Demand)',
    arrival: '3 hrs from pickup',
    onTime: 97,
    rating: 4.8,
    ratingCount: 28400,
    comfort: 92,
    eco: 35,
    co2: 32.4,
    crowd: 'Low',
    safety: 90,
    accessibility: true,
    tag: 'Fastest',
    tagColor: 'amber',
    features: ['Private AC Sedan', 'Door-to-door', 'Luggage Friendly', 'SOS GPS Tracking', 'Verified Driver'],
    color: '#F59E0B',
    gradient: 'from-amber-500 to-orange-600',
    seats: '4 seats (Private)',
    seatsCount: 4,
    seatsProb: 100,
    safetyScore: 90,
    wifi: false,
    toilet: false,
    charging: true,
    delayProb: 'Expressway clear — On time',
    operatorRating: 4.7,
    womenSafetyScore: 88,
    stops: [
      { name: 'Your Location', time: 'On demand', passed: false },
      { name: 'Mumbai Expressway', time: 'En route', passed: false },
      { name: 'Your Destination', time: '+3 hours', passed: false },
    ],
    fareBreakdown: [
      { label: 'Base Fare', amount: 1200 },
      { label: 'Expressway Toll', amount: 340 },
      { label: 'Platform Fee', amount: 65 },
      { label: 'GST (5%)', amount: 245 },
    ],
  },
  {
    id: 'cab_rapido',
    type: 'cab',
    name: 'Rapido ShareCab SUV',
    operator: 'Rapido Carpool',
    operatorCode: 'RPC',
    price: 450,
    duration: '3h 15m',
    durationMinutes: 195,
    departs: '07:30 AM',
    arrival: '10:45 AM',
    onTime: 91,
    rating: 4.3,
    ratingCount: 9800,
    comfort: 74,
    eco: 68,
    co2: 12.1,
    crowd: 'Moderate',
    safety: 88,
    accessibility: false,
    tag: 'Eco Pick',
    tagColor: 'green',
    features: ['AC SUV Shared', 'Luggage Space', 'Verified Co-passengers', 'SOS Location Share'],
    color: '#10B981',
    gradient: 'from-teal-500 to-emerald-600',
    seats: '1 seat left',
    seatsCount: 1,
    seatsProb: 100,
    safetyScore: 88,
    wifi: false,
    toilet: false,
    charging: true,
    delayProb: 'On time',
    operatorRating: 4.2,
    womenSafetyScore: 90,
    stops: [
      { name: 'Pickup Point', time: '07:30 AM', passed: false },
      { name: 'Expressway Entry', time: '08:00 AM', passed: false },
      { name: 'Drop-off Point', time: '10:45 AM', passed: false },
    ],
    fareBreakdown: [
      { label: 'Your Share', amount: 380 },
      { label: 'Toll Share', amount: 45 },
      { label: 'Platform Fee', amount: 25 },
    ],
  },
];

export const VOICE_COMMANDS = [
  {
    lang: 'EN' as const,
    label: 'Safest route for solo travelers',
    text: 'Find the safest route to Mumbai for a female solo traveler',
    response: 'Comparing all options for Mumbai. The MSRTC Shivneri AC Bus at 07:00 AM is highly recommended — it has a dedicated women\'s security system, live CCTV, GPS tracking linked to YatraX SOS, and an operator safety score of 96%. Shatabdi Express Coach B4 (Women\'s Coach) is also an excellent choice with a 97% women\'s safety score.',
  },
  {
    lang: 'EN' as const,
    label: 'Cheapest morning travel to Mumbai',
    text: 'Show me the cheapest way to Mumbai tomorrow morning',
    response: 'The cheapest option is MSRTC Shivneri AC Bus at ₹280 with 100% seat availability. Deccan Queen train at ₹380 is the next cheapest. For ₹335 more than the bus, Shatabdi Express gives you AC Chair Car, 98% on-time record, and WiFi — saving 45 minutes. I recommend the bus for best value, or Shatabdi for best experience.',
  },
  {
    lang: 'HI' as const,
    label: 'सीट कन्फर्म ट्रेन खोजें',
    text: 'किस ट्रेन में सीट कन्फर्म होने की सबसे अधिक संभावना है?',
    response: 'शताब्दी एक्सप्रेस (12002) में CC क्लास में 94% कन्फर्मेशन की संभावना है — अभी 42 सीटें उपलब्ध हैं। डेक्कन क्वीन में वेटिंग लिस्ट WL3 है, जिसमें 72% कन्फर्मेशन की उम्मीद है। मैं शताब्दी एक्सप्रेस बुक करने की सलाह देता हूँ।',
  },
  {
    lang: 'MR' as const,
    label: 'सर्वात जलद मार्ग सांगा',
    text: 'पुण्यावरून मुंबईला जाण्यासाठी सर्वात जलद मार्ग कोणता?',
    response: 'पुण्यावरून मुंबईसाठी सर्वात जलद ओला इंटरसिटी प्राईम कॅब आहे — फक्त ३ तास, थेट तुमच्या दारापर्यंत. ट्रेनमध्ये शताब्दी एक्सप्रेस (३:१५ तास) हा देखील उत्तम पर्याय आहे. कॅबची किंमत ₹१८५० आहे, तर शताब्दी ₹६१५ मध्ये मिळते.',
  },
];

export const POPULAR_ROUTES = [
  { from: 'Pune', to: 'Mumbai', count: '2.4M+ trips' },
  { from: 'Mumbai', to: 'Nashik', count: '890K+ trips' },
  { from: 'Pune', to: 'Goa', count: '620K+ trips' },
  { from: 'Mumbai', to: 'Shirdi', count: '1.1M+ trips' },
  { from: 'Pune', to: 'Hyderabad', count: '430K+ trips' },
  { from: 'Mumbai', to: 'Aurangabad', count: '380K+ trips' },
];
