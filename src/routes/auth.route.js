import express from "express";
import {
  userRegisterController,
  userLoginController,
  userLogoutController,
} from "../Controllers/auth.controller.js";

const router = express.Router();
// POST /api/auth/register
router.post("/register", userRegisterController);
// POST /api/auth/login
router.post("/login", userLoginController);

/**  Logout Api
 * POST /api/auth/logout
 *  -Logout the user
 */
router.post("/logout", userLogoutController);
// export the router
export default router;
