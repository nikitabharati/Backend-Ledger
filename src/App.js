// Create instance of the server and configure the middlewares used
import express from "express";
import authRouter from "./routes/auth.route.js";
import accountRouter from "./routes/account.route.js";
import cookieParser from "cookie-parser";
import transactionRouter from "./routes/transaction.route.js";
const app = express();
// Parse JSON bodies
app.use(express.json());
// parse cookie
app.use(cookieParser());

// route
// auth-route
app.use("/api/auth", authRouter);

// Account route
app.use("/api/accounts", accountRouter);

// Transaction routes
app.use("/api/transactions", transactionRouter);

export default app;

// The server will now be start in server.js
