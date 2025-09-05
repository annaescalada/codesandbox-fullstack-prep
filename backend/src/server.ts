import express from "express";
import cors from "cors";
import helmet from "helmet";
import { config } from "dotenv";
import connectDB from "./config/database";
import userRoutes from "./routes/user.routes";
import { errorHandler } from "./middleware/errorHandler";

// Load environment variables
config();

// Connect to database
connectDB();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/auth", userRoutes);

// Basic route
app.get("/", (req, res) => {
  res.json({ message: "Backend server is running!" });
});

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
