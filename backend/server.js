const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const authMiddleware = require("./middlewares/authMiddleware");
const roleMiddleware = require("./middlewares/roleMiddleware");
const app = express();
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const ownerRoutes = require("./routes/ownerRoutes");

app.use(cors());
app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/owner", ownerRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Store Rating API is running"
    });
});

app.get("/test-db", (req, res) => {
    db.query("SELECT 1", (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        res.json({
            message: "Database working"
        });
    });
});

app.get(
    "/api/test-user",
    authMiddleware,
    roleMiddleware("user"),
    (req, res) => {
        res.json({
            message: "You are an authenticated normal user",
            user: req.user
        });
    }
);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});