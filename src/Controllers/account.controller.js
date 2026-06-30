import { workAsyncStorageInstance } from "next/dist/server/app-render/work-async-storage-instance.js";
import { accountModel } from "../Models/account.model.js";
import { ImFileEmpty } from "react-icons/im";
/* Create a middleware to check if the user is logged in or not  */

async function createAccountController(req, res) {
  const user = req.user;
  try {
    const account = await accountModel.create({
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      account,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// A controller function to get all accounts

async function getAllAccountsController(req, res) {
  try {
    const accounts = await accountModel.find({ user: req.user._id });
    return res.status(200).json({
      success: true,
      accounts,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}
// Get account balance
async function getAccountBalanceController(req, res) {
  const { accountId } = req.params;
  const account = await accountModel.findOne({
    user: req.user._id,
    _id: accountId,
  });
  // Cif no acc present
  if (!account) {
    return res.status(404).json({
      message: "Account not found",
    });
  }

  // Check balance
  const balance = await account.getBalance();
  return res.status(200).json({
    accountId: account._id,
    balance,
  });
}
export {
  createAccountController,
  getAllAccountsController,
  getAccountBalanceController,
};
