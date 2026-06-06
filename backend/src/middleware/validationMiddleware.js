const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

const validateRegister = (req, res, next) => {
  const { name, email, password, address } = req.body;

  if (!name || !email || !password || !address) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  if (name.length < 20 || name.length > 60) {
    return res.status(400).json({
      success: false,
      message: "Name should be between 20 and 60 characters",
    });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      success: false,
      message: "Password must be 8-16 chars with uppercase and special character",
    });
  }

  if (address && address.length > 400) {
    return res.status(400).json({
      success: false,
      message: "Address should not exceed 400 characters",
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  next();
};

const validateAddUser = (req, res, next) => {
  const { name, email, password, address, role } = req.body;

  if (!name || !email || !password || !address || !role) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  if (name.length < 20 || name.length > 60) {
    return res.status(400).json({
      success: false,
      message: "Name should be between 20 and 60 characters",
    });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      success: false,
      message: "Password must be 8-16 chars with uppercase and special character",
    });
  }

  if (address && address.length > 400) {
    return res.status(400).json({
      success: false,
      message: "Address should not exceed 400 characters",
    });
  }

  const allowedRoles = ["ADMIN", "USER", "STORE_OWNER"];
  if (!allowedRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      message: "Invalid Role",
    });
  }

  next();
};

const validateAddStore = (req, res, next) => {
  const { name, email, address, ownerId } = req.body;

  if (!name || !email || !address || ownerId === undefined) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  if (address && address.length > 400) {
    return res.status(400).json({
      success: false,
      message: "Address should not exceed 400 characters",
    });
  }

  next();
};

const validateRating = (req, res, next) => {
  const { storeId, rating } = req.body;

  if (storeId === undefined || rating === undefined) {
    return res.status(400).json({
      success: false,
      message: "storeId and rating are required",
    });
  }

  const ratingNum = parseInt(rating);
  if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return res.status(400).json({
      success: false,
      message: "Rating must be between 1 and 5",
    });
  }

  next();
};

const validateChangePassword = (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Current password and new password are required",
    });
  }

  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({
      success: false,
      message: "New password must be 8-16 chars with uppercase and special character",
    });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateAddUser,
  validateAddStore,
  validateRating,
  validateChangePassword,
};
