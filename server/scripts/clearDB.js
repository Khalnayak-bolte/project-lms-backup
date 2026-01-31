const mongoose = require('mongoose');
require('dotenv').config();

const clearDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    const db = mongoose.connection;

    // Drop all collections
    const collections = await db.db.listCollections().toArray();
    for (let collection of collections) {
      await db.dropCollection(collection.name);
      console.log(`🗑 Dropped collection: ${collection.name}`);
    }

    console.log('✅ All collections cleared.');
    process.exit();
  } catch (err) {
    console.error('❌ Error clearing DB:', err);
    process.exit(1);
  }
};

clearDatabase();
