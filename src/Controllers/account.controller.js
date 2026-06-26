import { accountModel } from "../Models/account.model.js";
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

export { createAccountController };
