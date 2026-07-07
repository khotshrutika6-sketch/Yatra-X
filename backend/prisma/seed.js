import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with YatraX mock data...');

  // 1. Create a default test user
  const user = await prisma.user.upsert({
    where: { email: 'amit.verma@example.com' },
    update: {},
    create: {
      name: 'Amit Verma',
      email: 'amit.verma@example.com',
      phone: '+919876543210',
      language: 'EN',
    },
  });
  console.log(`User created: ${user.name}`);

  // 2. Create Vehicles
  const trainVehicle = await prisma.vehicle.upsert({
    where: { vehicle_no: 'TRN-12002' },
    update: {},
    create: {
      vehicle_no: 'TRN-12002',
      type: 'train',
      operator: 'Indian Railways (Shatabdi)',
      capacity: 72,
      gps_id: 'gps_trn_12002',
    },
  });

  const busVehicle = await prisma.vehicle.upsert({
    where: { vehicle_no: 'MH-14-BT-4792' },
    update: {},
    create: {
      vehicle_no: 'MH-14-BT-4792',
      type: 'bus',
      operator: 'MSRTC (Shivneri AC)',
      capacity: 40,
      gps_id: 'gps_msrtc_47b',
    },
  });

  const cabVehicle = await prisma.vehicle.upsert({
    where: { vehicle_no: 'MH-12-QX-9081' },
    update: {},
    create: {
      vehicle_no: 'MH-12-QX-9081',
      type: 'cab',
      operator: 'Uber Intercity',
      capacity: 4,
      gps_id: 'gps_uber_9081',
    },
  });
  console.log('Vehicles seeded.');

  // 3. Create Routes
  const routePuneMumbai = await prisma.route.create({
    data: {
      from: 'Pune',
      to: 'Mumbai',
      distance: 150.0,
      duration: '3h 15m',
    },
  });

  const routeSangliSgu = await prisma.route.create({
    data: {
      from: 'Sangli',
      to: 'SGU',
      distance: 30.0,
      duration: '0h 45m',
    },
  });
  console.log('Routes seeded.');

  // 4. Create Trips
  const tripTrain = await prisma.trip.create({
    data: {
      routeId: routePuneMumbai.id,
      vehicleId: trainVehicle.id,
      departure: new Date('2026-07-08T06:00:00Z'),
      arrival: new Date('2026-07-08T09:15:00Z'),
      status: 'Scheduled',
      safetyScore: 94.0,
      delayProb: 5,
      price: 615.0,
    },
  });

  const tripBus = await prisma.trip.create({
    data: {
      routeId: routeSangliSgu.id,
      vehicleId: busVehicle.id,
      departure: new Date('2026-07-08T08:15:00Z'),
      arrival: new Date('2026-07-08T09:00:00Z'),
      status: 'Active',
      safetyScore: 89.0,
      delayProb: 10,
      price: 280.0,
    },
  });
  console.log('Trips seeded.');

  // 5. Seed Seats for the Bus trip
  const seatsData = [];
  for (let i = 1; i <= 10; i++) {
    seatsData.push({
      tripId: tripBus.id,
      seat_number: `${i}A`,
      status: i === 4 ? 'Available' : 'Reserved',
    });
    seatsData.push({
      tripId: tripBus.id,
      seat_number: `${i}B`,
      status: 'Reserved',
    });
  }
  await prisma.seat.createMany({
    data: seatsData,
  });
  console.log('Seats created.');

  console.log('Database seeding complete successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
