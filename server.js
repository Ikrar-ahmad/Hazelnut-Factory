
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Database Connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

const OrderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  items: Array,
  total: Number,
  date: { type: Date, default: Date.now }
});
const Order = mongoose.model("orders", OrderSchema);

// Save Order API
app.post("/place-order", async (req, res) => {
  await new Order(req.body).save();
  res.json({ success: true });
});

// Get Orders API
app.get("/orders", async (req, res) => {
  const orders = await Order.find().sort({ date: -1 });
  res.json(orders);
});

app.listen(5001, () => console.log("Backend Running on Port 5001"));
