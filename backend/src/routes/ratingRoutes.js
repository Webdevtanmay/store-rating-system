const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  addRating,
  updateRating,
} = require("../controllers/ratingController");

const { validateRating } = require("../middleware/validationMiddleware");

router.post(
  "/add-rating",
  authMiddleware,
  roleMiddleware("USER"),
  validateRating,
  addRating
);

router.put(
  "/update-rating",
  authMiddleware,
  roleMiddleware("USER"),
  validateRating,
  updateRating
);

module.exports = router;