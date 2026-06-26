import mongoose from "mongoose";
import { ledgerModel } from "./ledger.model.js";
const accountSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: [true, "Account must be associated with a user"],
      index: true,
    },
    status: {
      type: String,
      enum: {
        values: ["ACTIVE", "FROZEN", "CLOSED"],
        message: "Status can be either ACTIVE ,FROZEN OR CLOSED",
      },
      default: "ACTIVE",
    },
    currency: {
      type: String,
      required: [true, "Currency is Required to create an account"],
      default: "INR",
    },
  },
  { timestamps: true }
);

// Creating a method to derive the balance of the user using ledger

accountSchema.methods.getBalance = async function () {
  const balanceData = await ledgerModel.aggregate([
    { $match: { account: this._id } },
    {
      $group: {
        _id: null,
        totalDebit: {
          $sum: {
            $cond: [{ $eq: ["$type", "DEBIT"] }, "$amount", 0],
          },
        },
        // total credit
        totalCredit: {
          $sum: {
            $cond: [{ $eq: ["$type", "CREDIT"] }, "$amount", 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        balance: { $subtract: ["$totalCredit", "$totalDebit"] },
      },
    },
  ]);

  // if it user's 1st transaction -> balance data returns empty array
  if (balanceData.length === 0) {
    return 0;
  }
  return balance.Data[0].balance;
};
accountSchema.index({ user: 1, status: 1 });
export const accountModel = mongoose.model("account", accountSchema);
