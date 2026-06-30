import { userModel } from "../Models/user.model.js";
import tokenBlacklistModel from "../Models/blacklist.model.js";
// import { sendRegistrationMail } from "../Services/email.service.js";
// JWT PACKAGE
import jwt from "jsonwebtoken";
// User register controller and POST /api/auth/register
async function userRegisterController(req, res) {
  const { email, password, name } = req.body;

  //   If email-Id exists
  const doesExist = await userModel.findOne({ email: email });

  if (doesExist) {
    return res
      .status(422)
      .json({ message: "The user already exists", status: "Failed" });
  }

  // Creating user if user does not exist
  const user = await userModel.create({ email, password, name });

  // creating token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("jwttoken", token);
  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });

  /** Email send  to new user **/
  // await sendRegistrationMail(user.email, user.name);
}

/**
 * This is controller  code
 * -UserLoginCOntroller
 * POST/api/auth/login
 **/

async function userLoginController(req, res) {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    return res.status(401).json({
      message: "Email or Password is INVALID",
    });
  }

  const isValidPassword = await user.comparePassword(password);
  if (!isValidPassword) {
    return res.status(401).json({
      message: "Email or Password is INVALID",
    });
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
  res.cookie("jwttoken", token);
  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
}

/**  User Logout Controller
 * POST /api/auth/logout
 *  -Logout the user
 */

async function userLogoutController(req, res) {
  const token =
    req.cookies.jwttoken || req.headers.authorization?.split(" ")[1];

  // Check if token not present
  if (!token) {
    return res.status(200).json("Successfully Logged out");
  }

  // Blacklist the token
  res.clearCookie("jwttoken");
  await tokenBlacklistModel.create({ token: token });
  res.status(200).json("Successfully Logged out");
}

export { userRegisterController, userLoginController, userLogoutController };
