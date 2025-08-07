const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const {
  loginEmployee,
  getEmployeeProfile,
  updateEmployeeProfile,
  changePassword,
  forgotPassword,

} = require("../controllers/employeeController");
const { verifyToken } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

// Public routes
router.post("/login", loginEmployee);
router.post("/forgot-password", forgotPassword);


// Protected routes (Employee only)
router.use(verifyToken); // All routes below require employee authentication

// Employee profile routes
router.get("/profile", getEmployeeProfile);
router.put("/profile", upload.single("image"), updateEmployeeProfile);
router.put("/change-password", changePassword);


module.exports = router;
