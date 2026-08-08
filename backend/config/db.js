import mongoose from "mongoose";

// Tracks whether we're actually talking to MongoDB. When false, the routes
// fall back to the in-memory mock store (see utils/memoryStore.js) so the
// product still works end-to-end during judging even if MONGO_URI is empty,
// unreachable, or the Atlas IP allowlist hasn't been configured yet.
export let dbConnected = false;

export async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.warn(
      "[db] MONGO_URI is not set — running in MOCK DATA mode. " +
        "Add a real connection string to .env to persist data in MongoDB."
    );
    dbConnected = false;
    return;
  }

  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    dbConnected = true;
    console.log("[db] Connected to MongoDB");
  } catch (err) {
    dbConnected = false;
    console.error(
      "[db] Could not connect to MongoDB, falling back to MOCK DATA mode:",
      err.message
    );
  }

  mongoose.connection.on("disconnected", () => {
    dbConnected = false;
    console.warn("[db] MongoDB disconnected — switching to MOCK DATA mode until it reconnects");
  });
  mongoose.connection.on("reconnected", () => {
    dbConnected = true;
    console.log("[db] MongoDB reconnected");
  });
}
