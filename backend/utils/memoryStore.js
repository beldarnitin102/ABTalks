// Minimal in-process store mirroring the shape of the Mongo models.
// Only used when dbConnected === false, so demos/screenshots/judging never
// hard-fail just because MONGO_URI is missing or unreachable.

const students = new Map(); // email -> student object
const otps = new Map(); // email -> { codeHash, attempts, expiresAt }

export const memoryStore = {
  students,
  otps,

  getStudent(email) {
    return students.get(email.toLowerCase());
  },
  upsertStudent(email, data) {
    const key = email.toLowerCase();
    const existing = students.get(key) || { email: key };
    const merged = { ...existing, ...data };
    students.set(key, merged);
    return merged;
  },

  setOtp(email, record) {
    otps.set(email.toLowerCase(), record);
  },
  getOtp(email) {
    const rec = otps.get(email.toLowerCase());
    if (rec && rec.expiresAt < Date.now()) {
      otps.delete(email.toLowerCase());
      return null;
    }
    return rec;
  },
  clearOtp(email) {
    otps.delete(email.toLowerCase());
  },
};
