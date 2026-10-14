require('dotenv').config();

const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

const host = process.env.DB_HOST || '127.0.0.1';
const dbName = process.env.DB_NAME || 'travlr';
const dbURI = `mongodb://${host}/${dbName}`;

async function seedDatabase() {
  try {
    // Validate every trip before replacing anything in the collection.
    await Promise.all(trips.map((trip) => new Trip(trip).validate()));

    await mongoose.connect(dbURI);
    await Trip.deleteMany({});
    await Trip.insertMany(trips);

    const savedTrips = await Trip.find({}).lean();
    console.log(JSON.stringify(savedTrips, null, 2));
    console.log(`Seeded ${savedTrips.length} trips.`);
  } catch (err) {
    console.error('Database seeding failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();