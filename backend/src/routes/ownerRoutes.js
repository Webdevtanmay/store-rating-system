const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  getStoreDashboard
} = require("../controllers/ownerController");

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("STORE_OWNER"),
  getStoreDashboard
);

router.get("/test", (req, res) => {
  res.json({
    message: "Owner Route Working"
  });
});

module.exports = router;