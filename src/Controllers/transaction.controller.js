import { transactionModel } from "../Models/transaction.model";
import mongoose from "mongoose";
import { ledgerModel } from "../Models/ledger.model";
import { accountModel } from "../Models/account.model";

/**
 
 * -Create a new transaction
 * The 10 step transfer flow
  *  Validate request
 * Validate idempotency key
 * Check acc status
 * derive sender balance form ledger
 * create transaction (pending)
 * create debit ledger entry
 * create credit ledger entry
 * mark transaction complete
 * commit mongodb sess
 * send email notification
 
 * **/
/* Validate request */
async function createTransaction(req, res) {
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;
  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({
      message:
        "Request cannot be processed since fromAccount, toAccount, amount, idempotencyKey not present",
    });
  }

  const fromUserAccount = await accountModel.findOne({
    _id: fromAccount,
  });
  const toUserAccount = await accountModel.findOne({
    _id: fromAccount,
  });
  if (!fromUserAccount || !toUser) {
    return res.status(400).json({
      message: "Invalid Accounts mentioned",
    });
  }

  /* Validate idempotency key */

  const doesTransactionExists = await transactionModel.findOne({
    idemPotencyKey: idempotencyKey,
  });

  if (doesTransactionExists) {
    if (doesTransactionExists.status === "COMPLETED") {
      return res.status(200).json({
        message: "Transaction already processed",
        transaction: doesTransactionExists,
      });
    }
    if (doesTransactionExists.status === "PENDING") {
      return res.status(200).json({
        message: "Transaction is being processed",
      });
    }

    if (doesTransactionExists.status === "Failed") {
      return res.status(500).json({
        message: "Transaction could not be processed",
      });
    }
    if (doesTransactionExists.status === "REVERSED") {
      return res.status(500).json({
        message: "Transaction was reversed ,please try again",
        transaction: doesTransactionExists,
      });
    }
  }

  /* Check Account status */

  if (fromUserAccount.status != "ACTIVE" || toUserAccount.status != "ACTIVE") {
    return res.status(400).json({
      message: "Both the accounts should be active to process the transaction",
    });
  }

  //   Check sender's balance - aggregation pipeline
  const balance = await fromUserAccount.getBalance();
  if (balance < amount) {
    return res.status(400).json({
      message: `Insufficient Balance , Current Balance is ${balance}`,
    });
  }

  // create transaction

  const session = await mongoose.startSession();
  session.startTransaction();
  const transactions = await transactionModel.create({
    fromAccount,
    toAccount,
    amount,
    idempotencyKey,
    status: "PENDING",
  });

  // DEBIT LEDGER ENTRY
  const debitLedger = await ledgerModel.create(
    {
      account: fromAccount,
      amount: amount,
      transaction: transaction._id,
      type: "DEBIT",
    },
    { session }
  );

  // credit ledger entry
  const creditLedger = await ledgerModel.create(
    {
      account: toAccount,
      amount: amount,
      transaction: transaction._id,
      type: "CREDIT",
    },
    { session }
  );

  transaction.status = "COMPLETED";
  await transaction.save({ session });

  await session.commitTransaction();
  await session.endSession();

  // send email code

  return res.status(200).json({
    message: "Transaction is completed",
  });
}
export { createTransaction };
