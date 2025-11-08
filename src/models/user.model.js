import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  nationality: String,
  status: { type: String, enum: ["Pending", "Done", "Failed"], default: "Pending" }
});

export const User = mongoose.model("User", userSchema);
