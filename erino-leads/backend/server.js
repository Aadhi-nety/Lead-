const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const leadRoutes = require("./routes/leads");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:3000",  // React app URL
  credentials: true,                // allow cookies/headers
}));
app.use(express.json());            // parse JSON requests
app.use(cookieParser());            // parse cookies

// Routes
app.use("/auth", authRoutes);
app.use("/leads", leadRoutes);

// Root check (optional)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB connected");
  app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
})
.catch(err => console.error("❌ MongoDB connection error:", err));
