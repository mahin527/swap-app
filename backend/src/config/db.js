import mongoose from "mongoose";

export const connectDB = async () => {
  const mongoUro = process.env.MONGODB_URI?.trim();
  if (!mongoUro) {
    throw new Error("MONGODB_URI is required!");
  }
  await mongoose.connect(mongoUro);
  console.log("mongodb is connected!");
};
