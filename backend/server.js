require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const frontendDir = path.join(__dirname, "../frontend");

// Middleware
app.use(cors());
app.use(express.json());

// Ignore browser favicon noise
app.get(["/favicon.ico", "/favicon.png"], (req, res) => res.status(204).end());

// Health check endpoint (does not wait for DB)
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Deskside E-commerce Backend Running Successfully!" });
});

// Ensure MongoDB is connected before handling API requests
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        res.status(500).json({ message: "Database connection failed", error: error.message });
    }
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Serve Frontend static files
app.use(express.static(frontendDir));

// Home Route -> Frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendDir, "index.html"));
});

// Export Express app for Vercel serverless runtime
module.exports = app;

// Start local server only when not running on Vercel
if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 5000;

    const startServer = async () => {
        try {
            await connectDB();

            app.listen(PORT, () => {
                console.log(`Server running at http://localhost:${PORT}`);
            });
        } catch (error) {
            console.error("Server startup failed:", error.message);
            process.exit(1);
        }
    };

    startServer();
}
