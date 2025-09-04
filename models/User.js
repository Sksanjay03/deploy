import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isVerified: { type: Boolean, default: false },
    verificationToken: { type: String }, // 👈 add token
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
