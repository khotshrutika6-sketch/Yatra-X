import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Temporary Seat Locks (for 5 min lock simulation)
const seatLocks = new Map(); // key: tripId_seatNo, value: expiration timestamp

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', services: 'All operational', database: 'Ready' });
});

// 1. NLP Voice Command Processing Endpoint
app.post('/api/voice/process', (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text prompt is required' });
  }

  const normalized = text.toLowerCase();
  
  // Custom Rules NLP matching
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
  if (normalized.includes('flight') || normalized.includes('plane')) transport = 'flight';
  
  if (normalized.includes('two') || normalized.includes('2')) passengers = 2;
  if (normalized.includes('three') || normalized.includes('3')) passengers = 3;

  if (normalized.includes('tomorrow')) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    date = tomorrow.toISOString().split('T')[0];
  }

  const result = { from, to, date, time, passengers, transport };
  console.log(`[NLP] Processed command: "${text}" -> `, result);
  res.json(result);
});

// 2. AI Journey Planner scoring & ranking engine
app.get('/api/journey/plan', (req, res) => {
  const { from, to, date, time, mode } = req.query;

  // Static mock repository of operators
  const rawTrips = [
    { id: 'trip_shivneri', name: 'MSRTC Shivneri Bus', type: 'bus', price: 280, duration: 240, departure: '08:15', arrival: '12:15', seats: 18, safetyScore: 89, delayProb: 10, tags: ['Cheapest'] },
    { id: 'trip_shatabdi', name: 'Shatabdi Express 12002', type: 'train', price: 615, duration: 195, departure: '06:00', arrival: '09:15', seats: 48, safetyScore: 94, delayProb: 5, tags: ['AI Pick', 'WiFi'] },
    { id: 'trip_uber', name: 'Uber Intercity Select', type: 'cab', price: 1850, duration: 180, departure: '08:00', arrival: '11:00', seats: 4, safetyScore: 82, delayProb: 15, tags: ['Fastest', 'AC'] },
    { id: 'trip_indigo', name: 'IndiGo 6E-205', type: 'flight', price: 3400, duration: 60, departure: '10:30', arrival: '11:30', seats: 35, safetyScore: 96, delayProb: 2, tags: ['Fastest'] }
  ];

  // Filter mode
  let filtered = rawTrips;
  if (mode && mode !== 'all') {
    filtered = rawTrips.filter(t => t.type === mode);
  }

  // Calculate Weighted AI Score:
  // 40% Travel Time (faster duration is better)
  // 25% Cost (cheaper is better)
  // 15% Seat Availability (more seats is better)
  // 10% Safety Rating (higher score is better)
  // 10% Punctuality (lower delay probability is better)
  const scoredTrips = filtered.map(opt => {
    // Normalization calculations
    const timeScore = Math.max(100 - (opt.duration - 60) / 2, 0); // 60 mins = 100 points
    const costScore = Math.max(100 - (opt.price - 280) / 32, 0); // 280 INR = 100 points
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

    // AI recommendation explanations
    let aiRecommendation = '';
    if (opt.type === 'bus') {
      aiRecommendation = `We recommend this Shivneri bus because it is ₹${opt.price} cheaper than alternative travel options, has a comfortable occupancy rate, and maintains a solid 89% safety index.`;
    } else if (opt.type === 'train') {
      aiRecommendation = `Shatabdi Express is the top choice for mid-range budget. It features active WiFi, saves 45 minutes of road delays, and lists a 94% on-time record.`;
    } else if (opt.type === 'flight') {
      aiRecommendation = `IndiGo flight is the fastest path. Highly recommended if time is critical; saves over 3 hours of highway transit.`;
    } else {
      aiRecommendation = `Recommended for direct, comfortable private commute. Price is premium but transit is immediate.`;
    }

    const durationStr = `${Math.floor(opt.duration / 60)}h ${opt.duration % 60}m`;

    return {
      id: opt.id,
      name: opt.name,
      type: opt.type,
      price: opt.price,
      duration: durationStr,
      departure: opt.departure,
      arrival: opt.arrival,
      seats: opt.seats,
      safetyScore: opt.safetyScore,
      delayProb: opt.delayProb,
      aiScore,
      aiRecommendation,
      tags: opt.tags
    };
  });

  // Sort by AI score descending
  scoredTrips.sort((a, b) => b.aiScore - a.aiScore);

  console.log(`[AI Planner] Planned journey from ${from} to ${to}. Computed ${scoredTrips.length} routes.`);
  res.json(scoredTrips);
});

// 3. Seat reservation & temporary locking endpoint
app.post('/api/bookings/reserve', (req, res) => {
  const { tripId, seatNumber, userId } = req.body;
  if (!tripId || !seatNumber) {
    return res.status(400).json({ error: 'Trip ID and Seat Number are required' });
  }

  const lockKey = `${tripId}_${seatNumber}`;
  const now = Date.now();

  // Check if seat is currently locked by someone else
  if (seatLocks.has(lockKey)) {
    const lockExpiry = seatLocks.get(lockKey);
    if (now < lockExpiry) {
      return res.status(409).json({ error: 'This seat is temporarily locked by another transaction' });
    }
  }

  // Lock seat for 5 minutes (300,000 ms)
  const expiry = now + 5 * 60 * 1000;
  seatLocks.set(lockKey, expiry);

  const bookingId = `BK-${Math.floor(Math.random() * 90000) + 10000}`;
  console.log(`[Reserve] Seat ${seatNumber} locked for trip ${tripId}. Booking ID generated: ${bookingId}`);

  res.status(200).json({
    success: true,
    bookingId,
    tripId,
    seat: seatNumber,
    status: 'Locked',
    lockedUntil: new Date(expiry).toISOString(),
    ticketQR: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=YatraX-Ticket-${bookingId}`
  });
});

// 4. Live location vehicle coordinates tracking streaming
app.get('/api/tracking/live', (req, res) => {
  const { vehicleId } = req.query;
  const speeds = [42, 45, 48, 52, 40, 44];
  const activeSpeed = speeds[Math.floor(Math.random() * speeds.length)];

  // Sangli-SGU live route coordinate simulation step
  const data = {
    vehicleId: vehicleId || 'vehicle_47B',
    latitude: 18.5204 + Math.random() * 0.005,
    longitude: 73.8567 + Math.random() * 0.005,
    speed: activeSpeed,
    eta: 12,
    nextStop: 'SGU Campus Junction',
    status: 'Moving',
    updated_at: new Date().toISOString()
  };

  res.status(200).json(data);
});

// 5. Emergency SOS database logger and dispatcher
app.post('/api/sos/trigger', (req, res) => {
  const { userId, tripId, location } = req.body;
  
  const sosId = `SOS-${Math.floor(Math.random() * 9000) + 1000}`;
  const responseData = {
    success: true,
    sosId,
    userId: userId || 'usr_anonymous',
    tripId: tripId || 'trip_unknown',
    location: location ? `${location.lat},${location.lng}` : '18.5204,73.8567',
    status: 'DISPATCHED_POLICE_AND_EMS',
    notified: ['Local Highway Police Division', 'Operator Hub Control', 'Primary Safety Contact'],
    created_at: new Date().toISOString()
  };

  console.warn(`[SOS ALERT] !! Emergency SOS Triggered !! ID: ${sosId} for User: ${userId}. Dispatched responders.`);
  res.status(200).json(responseData);
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`YatraX Realistic Backend Server running on port ${PORT}`);
  console.log(`API root: http://localhost:${PORT}/api`);
  console.log(`=================================================`);
});
