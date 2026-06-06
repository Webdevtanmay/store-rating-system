const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getDashboardStats,
  addUser,
  addStore,
  getAllStores,
  getAllUsers,
  getUserById,
} = require("../controllers/adminController");

const {
  validateAddUser,
  validateAddStore,
} = require("../middleware/validationMiddleware");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "Admin Dashboard Access Granted",
    });
  }
);

router.get(
  "/dashboard-stats",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getDashboardStats
);

router.post(
  "/add-user",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validateAddUser,
  addUser
);

router.post(
  "/add-store",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validateAddStore,
  addStore
);

router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllStores
);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllUsers
);

router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUserById
);

module.exports = router;