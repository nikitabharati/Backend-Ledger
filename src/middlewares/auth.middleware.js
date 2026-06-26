import { userModel } from "../Models/user.model.js";
import jwt from "jsonwebtoken";
async function authMiddleware(req, res, next) {
  const token = req.cookies.jwttoken || req.headers.authorization?.split("")[1];

  //user not logged in
  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorised access, token is missing" });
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

export { authMiddleware };
