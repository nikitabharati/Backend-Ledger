import express, { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createAccountController } from "../Controllers/account.controller.js";

const router = express.Router();

/**
 * -POST/api/account
 * Create a new account
 * -pROTECTED ROUTE**/
router.post("/", authMiddleware, createAccountController);
export default router;
