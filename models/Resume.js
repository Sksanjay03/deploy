
import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fullName: { type: String, required: true },
  education: { type: String, required: true },
  interests: { type: String, required: true },
  careerGoal: { type: String, required: true },
  industries: { type: String, required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Resume || mongoose.model("Resume", ResumeSchema);
