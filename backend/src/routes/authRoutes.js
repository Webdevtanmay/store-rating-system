const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  changePassword,
} = require("../controllers/authController");

const {
  validateRegister,
  validateLogin,
  validateChangePassword,
} = require("../middleware/validationMiddleware");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", validateRegister, registerUser);
router.post("/login", validateLogin, loginUser);

router.get(
  "/profile",
  authMiddleware,
  (req, res) => {
    res.json({
      success: true,
      user: req.user,
    });
  }
);

router.put(
  "/change-password",
  authMiddleware,
  validateChangePassword,
  changePassword
);

module.exports = router;