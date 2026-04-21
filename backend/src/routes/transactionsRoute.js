import express from "express";
import { createTransaction, deleteTransaction, getTransactionsbyId, getTransactionSummary, } from "../controllers/transactionsController.js";

const router = express.Router();

router.post("/", createTransaction);
router.get("/summary/:userId", getTransactionSummary);
router.get("/:userId", getTransactionsbyId);
router.delete("/:id", deleteTransaction);

export default router;