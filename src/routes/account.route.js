import express, { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  createAccountController,
  getAllAccountsController,
  getAccountBalanceController,
} from "../Controllers/account.controller.js";

const router = express.Router();

/**
 * -POST/api/account
 * Create a new account
 * -pROTECTED ROUTE**/
router.post("/", authMiddleware, createAccountController);

/**
 * -GET/api/account
 * Get all thea accounts of user
 * -pROTECTED ROUTE**/

router.get("/", authMiddleware, getAllAccountsController);

/**
 * -GET/api/account/balance/:id
 * Get the balance of your acc
 * -pROTECTED ROUTE**/

router.get("/balance/:accountId", authMiddleware, getAccountBalanceController);

export default router;
