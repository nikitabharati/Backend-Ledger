import mongoose from "mongoose";
const tokenBlacklistSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required"],
      unique: [true, "Token is already blacklisted"],
    },
    blacklistedAt: {
      type: Date,
      default: Date.now,
      immutable: true,
    },
  },
  { timestamps: true }
);

tokenBlacklistSchema.index(
  { createAt: 1 },
  //   { blacklistedAt: 1 },
  { expireAfterSeconds: 60 * 60 * 24 * 30 }
);

const tokenBlacklistModel = mongoose.model(
  "tokenBlacklist",
  tokenBlacklistSchema
);
export default tokenBlacklistModel;
