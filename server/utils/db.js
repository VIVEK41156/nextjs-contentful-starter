import mongoose from 'mongoose';

export async function connectDatabase(mongoUri) {
  try {
    if (!mongoUri) throw new Error('MONGODB_URI is not defined');
    await mongoose.connect(mongoUri, {
      autoIndex: true
    });
    return mongoose.connection.readyState === 1;
  } catch (error) {
    console.warn('[db] Falling back to in-memory data. Reason:', error.message);
    return false;
  }
}

export default mongoose;

