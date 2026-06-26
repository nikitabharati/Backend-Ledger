import express, { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { createTransaction } from "../Controllers/transaction.controller.js";

import { Route } from "react-router-dom";
const transactionRouter = express.Router();

/**  Transaction router
 * -POST/api/transactions
 * -Create a Transaction
 **/

transactionRouter.post("/", authMiddleware, createTransaction);

export default transactionRouter;
