import Payment from "../models/Payment.js";

// Create a new payment record
export const createPayment = async (req, res) => {
  try {
    const { wallet, amount, jobTitle, txHash } = req.body;

    if (!wallet || !amount || !jobTitle || !txHash) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const existingPayment = await Payment.findOne({ txHash });
    if (existingPayment) {
      return res.status(409).json({ error: "Transaction already logged." });
    }

    const newPayment = new Payment({ wallet, amount, jobTitle, txHash });
    await newPayment.save();

    res.status(201).json(newPayment);
  } catch (err) {
    console.error("Payment log error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get all payment logs
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (err) {
    console.error("Fetch payments error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
