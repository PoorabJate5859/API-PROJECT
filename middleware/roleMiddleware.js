/**
 * Role-based Access Control Middleware
 * Provides authorization based on user roles
 */

/**
 * Middleware to authorize specific roles
 * @param {...string} roles - Allowed roles for the route
 * @returns {Function} - Express middleware function
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required roles: ${roles.join(', ')}. Your role: ${req.user.role}`,
      });
    }

    next();
  };
};

/**
 * Middleware to ensure only Admin can access
 */
const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'User not authenticated',
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.',
    });
  }

  next();
};

/**
 * Middleware to ensure only Manager or Admin can access
 */
const managerOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'User not authenticated',
    });
  }

  if (!['admin', 'manager'].includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Manager or Admin privileges required.',
    });
  }

  next();
};

/**
 * Middleware to ensure user can only access their own data
 * or if they are admin/manager with appropriate permissions
 */
const ownerOrAuthorized = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'User not authenticated',
    });
  }

  const userId = req.params.id || req.params.userId;
  const userRole = req.user.role;
  const currentUserId = req.user._id.toString();

  // Admin can access any user's data
  if (userRole === 'admin') {
    return next();
  }

  // Manager can access their own data and their managed employees
  if (userRole === 'manager') {
    if (userId === currentUserId) {
      return next();
    }
    // Additional check for managed employees can be added here
    // For now, allow managers to access employee data
    return next();
  }

  // Employee can only access their own data
  if (userRole === 'employee') {
    if (userId === currentUserId) {
      return next();
    }
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only access your own data.',
    });
  }

  return res.status(403).json({
    success: false,
    message: 'Access denied.',
  });
};

/**
 * Middleware to check if manager can manage specific employee
 * Used for employee management operations
 */
const canManageEmployee = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'User not authenticated',
    });
  }

  // Admin can manage any employee
  if (req.user.role === 'admin') {
    return next();
  }

  // Manager can manage employees in their department
  if (req.user.role === 'manager') {
    const Employee = require('../models/Employee');
    const employeeId = req.params.id || req.params.employeeId;
    
    try {
      const employee = await Employee.findById(employeeId);
      if (!employee) {
        return res.status(404).json({
          success: false,
          message: 'Employee not found',
        });
      }

      // Check if manager is from same department or is the assigned manager
      if (employee.department === req.user.department || 
          employee.managedBy?.toString() === req.user._id.toString()) {
        return next();
      }

      return res.status(403).json({
        success: false,
        message: 'You can only manage employees in your department',
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Error checking employee permissions',
        error: error.message,
      });
    }
  }

  return res.status(403).json({
    success: false,
    message: 'Access denied. Manager or Admin privileges required.',
  });
};

/**
 * Middleware for web routes - redirects instead of JSON response
 */
const webAuthorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      req.flash('error', 'Please log in to access this page');
      return res.redirect('/login');
    }

    if (!roles.includes(req.user.role)) {
      req.flash('error', `Access denied. Required roles: ${roles.join(', ')}`);
      return res.redirect('/dashboard');
    }

    next();
  };
};

module.exports = {
  authorize,
  adminOnly,
  managerOrAdmin,
  ownerOrAuthorized,
  canManageEmployee,
  webAuthorize,
};
