import express, { Router } from "express";
import {
  authMiddleware,
  authSystemMiddleware,
} from "../middlewares/auth.middleware.js";
import {
  createTransaction,
  createInitialTransactionFunds,
} from "../Controllers/transaction.controller.js";

const transactionRouter = express.Router();

/**  Transaction router
 * -POST/api/transactions
 * -Create a Transaction
 **/

transactionRouter.post("/", authMiddleware, createTransaction);

// Additional transaction route

transactionRouter.post(
  "/system/initialfunds",
  authSystemMiddleware,
  createInitialTransactionFunds
);

export default transactionRouter;
