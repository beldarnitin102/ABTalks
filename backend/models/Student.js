import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    day: { type: Number, required: true },
    githubUrl: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
    note: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "submitted", "missed"],
      default: "pending",
    },
    submittedAt: { type: Date },
  },
  { _id: false }
);

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    college: { type: String, default: "" },
    track: { type: String, default: "Full Stack" },
    avatarSeed: { type: String, default: () => Math.random().toString(36).slice(2, 8) },

    startDate: { type: Date, default: Date.now },
    currentDay: { type: Number, default: 1 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    totalSubmitted: { type: Number, default: 0 },
    totalMissed: { type: Number, default: 0 },

    badges: { type: [String], default: [] },
    submissions: { type: [submissionSchema], default: [] },

    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.Student || mongoose.model("Student", studentSchema);
