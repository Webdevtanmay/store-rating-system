const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./src/routes/authRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const ratingRoutes = require("./src/routes/ratingRoutes");
const ownerRoutes = require("./src/routes/ownerRoutes");
const storeRoutes = require("./src/routes/storeRoutes");
const errorHandler = require("./src/middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/stores", storeRoutes);

app.get("/", (req, res) => {
    res.send("Store Rating API Running");
});

const prisma = require("./src/config/prisma");

app.get("/test-db", async (req, res, next) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        next(error);
    }
});

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running On ${PORT}`);
});

