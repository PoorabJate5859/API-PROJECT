const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

/**
 * Manager Schema
 * Defines the structure for Manager users with limited admin access
 */
const managerSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters long"],
      maxlength: [30, "Username cannot exceed 30 characters"],
      match: [
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores",
      ],
    },
    image: {
      type: String,
      default: null,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Don't include password in queries by default
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      match: [/^[\+]?[1-9][\d]{0,15}$/, "Please enter a valid phone number"],
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
      maxlength: [30, "Department cannot exceed 30 characters"],
    },
    role: {
      type: String,
      default: "manager",
      immutable: true, // Cannot be changed after creation
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: "Admin",
      required: [true, "Manager must be created by an Admin"],
    },
    // Managers can manage employees in their department
    managedEmployees: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Employee",
      },
    ],
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

/**
 * Pre-save middleware to hash password
 */
managerSchema.pre("save", async function (next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified("password")) return next();
  if (typeof this.password !== "string" || !this.password.trim()) return next();

  try {
    // Hash password with cost of 12
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Instance method to check password
 * @param {string} enteredPassword - Password to check
 * @returns {boolean} - True if password matches
 */
managerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Instance method to generate reset password token
 * @returns {string} - Reset token
 */
managerSchema.methods.getResetPasswordToken = function () {
  // Generate token
  const resetToken = require("crypto").randomBytes(20).toString("hex");

  // Hash token and set to resetPasswordToken field
  this.resetPasswordToken = require("crypto")
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  // Set expire time (10 minutes)
  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

/**
 * Static method to find manager by email
 * @param {string} email - Manager email
 * @returns {Object} - Manager object
 */
managerSchema.statics.findByEmail = function (email) {
  if (!email || typeof email !== "string") return null;
  return this.findOne({ email: email.toLowerCase() });
};

/**
 * Static method to find managers by department
 * @param {string} department - Department name
 * @returns {Array} - Array of managers
 */
managerSchema.statics.findByDepartment = function (department) {
  return this.find({ department: department, isActive: true });
};

module.exports = mongoose.model("Manager", managerSchema);
