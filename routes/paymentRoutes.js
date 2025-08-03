import express from "express";
import { createPayment, getAllPayments } from "../controllers/paymentController.js";

const router = express.Router();

// POST /api/payments — log a new payment
router.post("/", createPayment);

// GET /api/payments — fetch all payment logs
router.get("/", getAllPayments);

export default router;
