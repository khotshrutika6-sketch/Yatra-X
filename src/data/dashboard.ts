// ─── Dashboard Data ────────────────────────────────────────────────────────

export const ANALYTICS_DATA = [
  { month: 'Jan', trips: 8, co2Saved: 24, moneySaved: 1800, km: 380 },
  { month: 'Feb', trips: 12, co2Saved: 38, moneySaved: 2400, km: 590 },
  { month: 'Mar', trips: 10, co2Saved: 31, moneySaved: 2100, km: 480 },
  { month: 'Apr', trips: 15, co2Saved: 48, moneySaved: 3200, km: 720 },
  { month: 'May', trips: 18, co2Saved: 56, moneySaved: 3800, km: 860 },
  { month: 'Jun', trips: 22, co2Saved: 68, moneySaved: 4600, km: 1040 },
];

export const UPCOMING_JOURNEYS = [
  {
    id: 'uj1',
    from: 'Pune',
    to: 'Mumbai',
    date: 'Tomorrow, Jul 7',
    time: '06:00 AM',
    transport: 'Shatabdi Express',
    type: 'train' as const,
    status: 'confirmed' as const,
    pnr: 'PNR2841056',
    seat: 'C4 – 23',
    color: '#2563EB',
  },
  {
    id: 'uj2',
    from: 'Mumbai',
    to: 'Pune',
    date: 'Jul 9, 2026',
    time: '07:30 PM',
    transport: 'MSRTC Shivneri',
    type: 'bus' as const,
    status: 'confirmed' as const,
    pnr: 'BK9428831',
    seat: 'Seat 14',
    color: '#8B5CF6',
  },
  {
    id: 'uj3',
    from: 'Pune',
    to: 'Goa',
    date: 'Jul 15, 2026',
    time: '10:00 PM',
    transport: 'Volvo Sleeper',
    type: 'bus' as const,
    status: 'pending' as const,
    pnr: '—',
    seat: '—',
    color: '#22D3EE',
  },
];

export const RECENT_SEARCHES = [
  { from: 'Pune', to: 'Mumbai', date: 'Today' },
  { from: 'Mumbai', to: 'Nashik', date: 'Yesterday' },
  { from: 'Pune', to: 'Hyderabad', date: '3 days ago' },
  { from: 'Mumbai', to: 'Shirdi', date: 'Last week' },
];

export const SAVED_ROUTES = [
  { from: 'Pune', to: 'Mumbai', frequency: 'Every week', preferred: 'train' },
  { from: 'Mumbai', to: 'Nashik', frequency: 'Monthly', preferred: 'bus' },
];

export const AI_RECOMMENDATIONS = [
  {
    id: 'r1',
    title: 'Early bird deal!',
    desc: 'Book Shatabdi Express for Jul 10 — 18% cheaper than usual.',
    saving: '₹112',
    icon: '🎯',
    action: 'Book Now',
  },
  {
    id: 'r2',
    title: 'Best time to travel',
    desc: 'Tuesday morning has 40% less crowd on Pune–Mumbai route.',
    saving: null,
    icon: '📊',
    action: 'Plan Trip',
  },
  {
    id: 'r3',
    title: 'CO₂ saving opportunity',
    desc: 'Switch to train for 3 upcoming trips — save 68 kg CO₂.',
    saving: '68 kg CO₂',
    icon: '🌱',
    action: 'Explore',
  },
];

export const NOTIFICATIONS_DATA = [
  {
    id: 'n1',
    type: 'warning' as const,
    title: 'Heavy rain alert',
    message: 'Heavy rain warning along Mumbai-Pune Expressway. Cabs expect 20–30 min extra delay.',
    time: '2 min ago',
    read: false,
  },
  {
    id: 'n2',
    type: 'info' as const,
    title: 'Platform change',
    message: 'Shatabdi Express (12002) will arrive on Platform 3 at Pune Junction tomorrow.',
    time: '15 min ago',
    read: false,
  },
  {
    id: 'n3',
    type: 'success' as const,
    title: 'Booking confirmed',
    message: 'Your Shatabdi Express ticket (PNR: 2841056) is confirmed. Seat: C4-23.',
    time: '2 hrs ago',
    read: true,
  },
  {
    id: 'n4',
    type: 'ai' as const,
    title: 'AI Recommendation',
    message: 'Based on your travel pattern, book your July 15 Goa trip now — prices rise 35% in 3 days.',
    time: '4 hrs ago',
    read: true,
  },
  {
    id: 'n5',
    type: 'warning' as const,
    title: 'Delay alert',
    message: 'Deccan Queen Express is running 12 minutes late today due to track maintenance near Lonavala.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n6',
    type: 'info' as const,
    title: 'Seat availability dropping',
    message: 'Only 8 seats left on Shatabdi Express for Jul 10. Price may increase soon.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'n7',
    type: 'success' as const,
    title: 'Reward earned!',
    message: 'You earned 240 YatraX Points for your last trip. Total: 3,840 points.',
    time: '2 days ago',
    read: true,
  },
];

export const TRAVEL_HISTORY = [
  { from: 'Pune', to: 'Mumbai', date: 'Jul 2, 2026', transport: 'Shatabdi Express', fare: 615, status: 'completed' as const },
  { from: 'Mumbai', to: 'Pune', date: 'Jun 28, 2026', transport: 'MSRTC Shivneri', fare: 280, status: 'completed' as const },
  { from: 'Pune', to: 'Nashik', date: 'Jun 22, 2026', transport: 'Purple Travels', fare: 490, status: 'completed' as const },
  { from: 'Mumbai', to: 'Pune', date: 'Jun 15, 2026', transport: 'Deccan Queen', fare: 380, status: 'completed' as const },
  { from: 'Pune', to: 'Mumbai', date: 'Jun 10, 2026', transport: 'Ola Intercity', fare: 1850, status: 'completed' as const },
];

export const QUICK_ACTIONS = [
  { id: 'search', label: 'Search Journey', icon: 'Search', color: '#2563EB' },
  { id: 'compare', label: 'Compare Options', icon: 'BarChart2', color: '#8B5CF6' },
  { id: 'track', label: 'Live Tracking', icon: 'MapPin', color: '#22D3EE' },
  { id: 'assistant', label: 'AI Assistant', icon: 'Mic', color: '#10B981' },
];

export const STAT_CARDS = [
  { label: 'Upcoming Trips', value: '3', icon: 'Calendar', color: '#2563EB', change: '+1 this week' },
  { label: 'Monthly Savings', value: '₹4,600', icon: 'TrendingDown', color: '#10B981', change: '↑ 21% vs last month' },
  { label: 'CO₂ Saved', value: '68 kg', icon: 'Leaf', color: '#22D3EE', change: 'This month' },
  { label: 'Reward Points', value: '3,840', icon: 'Award', color: '#F59E0B', change: '+240 last trip' },
];
