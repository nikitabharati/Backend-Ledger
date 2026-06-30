import { userModel } from "../Models/user.model.js";
import jwt from "jsonwebtoken";
import tokenBlacklistModel from "../Models/blacklist.model.js";
async function authMiddleware(req, res, next) {
  const token =
    req.cookies.jwttoken || req.headers.authorization?.split(" ")[1];

  //user not logged in
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorised access, token is missing" });
  }

  const isBlacklisted = await tokenBlacklistModel.findOne({ token });

  // If blacklisted return
  if (isBlacklisted) {
    return res
      .status(401)
      .json({ message: "unAuthorised Access ,token is invalid" });
  }

  // Errors
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.userId).select("-password");
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Token is invalid" });
  }
}

async function authSystemMiddleware(req, res, next) {
  // Check if token is present
  const token =
    req.cookies.jwttoken || req.headers.authorization?.split(" ")[1];
  // Code if no token present
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorised access, token is missing" });
  }

  // If tokekn is blacklisted
  const isBlacklisted = await tokenBlacklistModel.findOne({ token });

  // If blacklisted return
  if (isBlacklisted) {
    return res
      .status(401)
      .json({ message: "unAuthorised access , token is invalid" });
  }
  // Verify it in errors
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.userId).select("+systemUser");
    if (!user.systemUser) {
      return res.status(403).json({ message: "System user not found" });
    }
    req.user = user;
    return next();
  } catch (err) {
    console.log("JWT Error:", err);
    return res.status(401).json({
      message: err.message,
    });
  }
}

export { authMiddleware, authSystemMiddleware };
