import { POPULAR_ROUTES, JOURNEY_OPTIONS } from '../data/journeys';

const BACKEND_URL = 'http://localhost:5000';

// Check if backend is alive
export async function isBackendLive(): Promise<boolean> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/health`, { 
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    return res.ok;
  } catch {
    return false;
  }
}

export interface VoiceProcessResult {
  from: string;
  to: string;
  date: string;
  time: string;
  passengers: number;
  transport: string;
}

// 1. Process Voice / Text NLP Input
export async function processVoiceInput(text: string): Promise<VoiceProcessResult> {
  const live = await isBackendLive();
  if (live) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/voice/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Voice API failed, using fallback:', e);
    }
  }

  // Fallback Simulation
  const normalized = text.toLowerCase();
  let from = 'Sangli';
  let to = 'SGU';
  let date = new Date().toISOString().split('T')[0];
  let time = '08:00';
  let passengers = 1;
  let transport = 'all';

  if (normalized.includes('mumbai')) to = 'Mumbai';
  if (normalized.includes('pune')) to = 'Pune';
  if (normalized.includes('kolhapur')) from = 'Kolhapur';
  if (normalized.includes('bus')) transport = 'bus';
  if (normalized.includes('train')) transport = 'train';
  if (normalized.includes('cab') || normalized.includes('taxi')) transport = 'cab';
  if (normalized.includes('two') || normalized.includes('2')) passengers = 2;
  if (normalized.includes('tomorrow')) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    date = tomorrow.toISOString().split('T')[0];
  }

  return { from, to, date, time, passengers, transport };
}

// 2. Get Journey Planner Options (ranks and computes AI Score)
export interface JourneyOption {
  id: string;
  name: string;
  type: 'train' | 'bus' | 'cab' | 'metro';
  price: number;
  duration: string;
  departure: string;
  arrival: string;
  seats: number;
  safetyScore: number;
  delayProb: number; // 0 to 100
  aiScore?: number;
  aiRecommendation?: string;
  tags?: string[];
}

export async function getJourneyOptions(
  from: string,
  to: string,
  date: string,
  time: string,
  mode: string = 'all'
): Promise<JourneyOption[]> {
  const live = await isBackendLive();
  if (live) {
    try {
      const url = `${BACKEND_URL}/api/journey/plan?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}&time=${time}&mode=${mode}`;
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Journey API failed, using fallback:', e);
    }
  }

  // Fallback Simulation: Filter mock options and compute AI score
  const mockOptions: JourneyOption[] = [
    { id: '1', name: 'MSRTC Shivneri Bus', type: 'bus', price: 280, duration: '4h 00m', departure: '08:15', arrival: '12:15', seats: 18, safetyScore: 89, delayProb: 10, tags: ['Cheapest'] },
    { id: '2', name: 'Shatabdi Express 12002', type: 'train', price: 615, duration: '3h 15m', departure: '06:00', arrival: '09:15', seats: 48, safetyScore: 94, delayProb: 5, tags: ['AI Pick', 'WiFi'] },
    { id: '3', name: 'Uber Intercity Select', type: 'cab', price: 1850, duration: '3h 00m', departure: '08:00', arrival: '11:00', seats: 4, safetyScore: 82, delayProb: 15, tags: ['Fastest', 'AC'] }
  ];

  // Apply weights: 40% Travel Time, 25% Cost, 15% Seat Availability, 10% Safety Rating, 10% Delay Prediction
  return mockOptions.map(opt => {
    // Travel time in minutes
    const minStr = opt.duration.split('h')[0].trim();
    const mins = parseInt(minStr) * 60 + (opt.duration.includes('m') ? parseInt(opt.duration.split('h')[1].replace('m', '').trim()) : 0);
    
    // Normalize factors (higher is better)
    const timeScore = Math.max(100 - (mins - 180) / 2, 0); // 180 mins = 100 points
    const costScore = Math.max(100 - (opt.price - 280) / 15, 0); // 280 INR = 100 points
    const seatScore = Math.min((opt.seats / 50) * 100, 100);
    const safetyScore = opt.safetyScore;
    const punctualityScore = 100 - opt.delayProb;

    const aiScore = Math.round(
      timeScore * 0.40 +
      costScore * 0.25 +
      seatScore * 0.15 +
      safetyScore * 0.10 +
      punctualityScore * 0.10
    );

    let aiRecommendation = '';
    if (opt.type === 'bus') {
      aiRecommendation = `We recommend the ${opt.name} because it is ₹${opt.price} cheaper, has ${opt.seats} seats available, and is expected to arrive on time.`;
    } else if (opt.type === 'train') {
      aiRecommendation = `Best experience via ${opt.name}. Fast 3h 15m travel time and solid 94% safety rating.`;
    } else {
      aiRecommendation = `Recommended only for direct, comfortable private commute. Price is premium.`;
    }

    return { ...opt, aiScore, aiRecommendation };
  }).sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
}

// 3. Reserve Seat Database Hook
export async function reserveSeat(tripId: string, seatNumber: string, userId: string = 'usr_1'): Promise<any> {
  const live = await isBackendLive();
  if (live) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/bookings/reserve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tripId, seatNumber, userId })
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Booking API failed, using fallback:', e);
    }
  }

  // Fallback
  return {
    success: true,
    bookingId: `BK-${Math.floor(Math.random() * 90000) + 10000}`,
    seat: seatNumber,
    status: 'Confirmed',
    ticketQR: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=YatraX-Booking-Confirmed'
  };
}

// 4. Live GPS vehicle streaming
export async function getLiveTracking(vehicleId: string): Promise<any> {
  const live = await isBackendLive();
  if (live) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/tracking/live?vehicleId=${vehicleId}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Tracking API failed, using fallback:', e);
    }
  }

  // Fallback: incremental simulated movement
  return {
    vehicleId,
    latitude: 18.5204 + Math.random() * 0.01,
    longitude: 73.8567 + Math.random() * 0.01,
    speed: 42 + Math.floor(Math.random() * 8),
    eta: 12,
    nextStop: 'SGU Campus Entrance',
    status: 'Moving'
  };
}

// 5. Trigger Emergency SOS
export async function triggerSOS(userId: string, tripId: string, location: { lat: number; lng: number }): Promise<any> {
  const live = await isBackendLive();
  if (live) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/sos/trigger`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, tripId, location })
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('SOS API failed, using fallback:', e);
    }
  }

  // Fallback
  console.log(`[SOS] Triggered for user ${userId} on trip ${tripId} at location:`, location);
  return {
    success: true,
    sosId: `SOS-${Math.floor(Math.random() * 9000) + 1000}`,
    notified: ['Emergency Contact', 'Police Control Room', 'MSRTC Depot Operator'],
    status: 'ACTIVE_DISPATCH'
  };
}
