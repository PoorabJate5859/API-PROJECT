# Admin Panel - Node.js Backend

A secure, production-ready Admin Panel with **three roles: Admin, Manager, and Employee** built using Node.js, Express, MongoDB, JWT authentication, and modern web technologies.

## 🚀 Features

### **Role-Based Access Control**
- **Admin**: Full system access - register/login, manage profile, add/view/activate/deactivate Managers & Employees
- **Manager**: Limited admin access - login, profile management, add/view Employees in their department
- **Employee**: Basic access - login, profile management, view dashboard

### **Security Features**
- JWT authentication with token expiry
- bcrypt password hashing (cost factor: 12)
- Role-based middleware protection
- Rate limiting for API endpoints
- Helmet.js for security headers
- Input validation with express-validator
- CORS protection

### **Additional Features**
- Email notifications with Nodemailer
- Password reset functionality
- Session management
- Modern responsive UI with Bootstrap 5
- API documentation endpoint
- Health check endpoint
- Graceful error handling

## 📁 Project Structure

```
project/
├── config/
│   ├── db.js              # MongoDB connection
│   └── passport.js        # Passport JWT strategy
├── controllers/
│   ├── adminController.js # Admin operations
│   ├── managerController.js # Manager operations
│   └── employeeController.js # Employee operations
├── middleware/
│   ├── authMiddleware.js  # JWT authentication
│   └── roleMiddleware.js  # Role-based access control
├── models/
│   ├── Admin.js           # Admin schema
│   ├── Manager.js         # Manager schema
│   └── Employee.js        # Employee schema
├── routes/
│   ├── adminRoutes.js     # Admin API routes
│   ├── managerRoutes.js   # Manager API routes
│   └── employeeRoutes.js  # Employee API routes
├── views/
│   ├── login.ejs          # Login page
│   └── dashboard.ejs      # Dashboard page
├── public/
│   ├── css/style.css      # Custom styles
│   └── js/login.js        # Frontend JavaScript
├── .env                   # Environment variables
├── package.json           # Dependencies
└── server.js              # Main server file
```

## 🛠️ Installation & Setup

### **Prerequisites**
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### **Step 1: Clone/Setup Project**

1. The project structure has been created for you
2. Navigate to the project directory:
   ```bash
   cd "Admin Panel"
   ```

### **Step 2: Install Dependencies**

```bash
npm install
```

### **Step 3: Environment Configuration**

Update the `.env` file with your configuration:

```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/admin_panel

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

# Session Configuration
SESSION_SECRET=your_session_secret_key_here_change_in_production

# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@gmail.com

# Server Configuration
PORT=3000
NODE_ENV=development

# Frontend URL (for email links)
FRONTEND_URL=http://localhost:3000
```

### **Step 4: Start MongoDB**

Make sure MongoDB is running:
```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas (cloud) - update MONGO_URI in .env
```

### **Step 5: Start the Server**

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## 🌐 API Endpoints

### **Admin Endpoints**
```
POST   /api/admin/register              # Register new admin
POST   /api/admin/login                 # Admin login
GET    /api/admin/profile               # Get admin profile
PUT    /api/admin/profile               # Update admin profile
PUT    /api/admin/change-password       # Change password
POST   /api/admin/forgot-password       # Forgot password
PUT    /api/admin/reset-password/:token # Reset password
POST   /api/admin/managers              # Create manager
GET    /api/admin/managers              # Get all managers
PUT    /api/admin/managers/:id/toggle-status # Toggle manager status
GET    /api/admin/employees             # Get all employees
PUT    /api/admin/employees/:id/toggle-status # Toggle employee status
```

### **Manager Endpoints**
```
POST   /api/managers/login              # Manager login
GET    /api/managers/profile            # Get manager profile
PUT    /api/managers/profile            # Update manager profile
PUT    /api/managers/change-password    # Change password
POST   /api/managers/forgot-password    # Forgot password
PUT    /api/managers/reset-password/:token # Reset password
POST   /api/managers/employees          # Create employee
GET    /api/managers/employees          # Get managed employees
GET    /api/managers/employees/:id      # Get employee by ID
```

### **Employee Endpoints**
```
POST   /api/employees/login             # Employee login
GET    /api/employees/profile           # Get employee profile
PUT    /api/employees/profile           # Update employee profile
PUT    /api/employees/change-password   # Change password
POST   /api/employees/forgot-password   # Forgot password
PUT    /api/employees/reset-password/:token # Reset password
GET    /api/employees/dashboard         # Get dashboard data
```

### **Utility Endpoints**
```
GET    /api                             # API documentation
GET    /health                          # Health check
```

## 🧪 Testing with Postman

### **1. First Admin Registration**
```http
POST http://localhost:3000/api/admin/register
Content-Type: application/json

{
  "name": "Super Admin",
  "email": "admin@example.com",
  "password": "admin123",
  "phone": "+1234567890"
}
```

### **2. Admin Login**
```http
POST http://localhost:3000/api/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### **3. Create Manager (Admin only)**
```http
POST http://localhost:3000/api/admin/managers
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "John Manager",
  "email": "manager@example.com",
  "password": "manager123",
  "phone": "+1234567891",
  "department": "IT"
}
```

### **4. Create Employee (Manager)**
```http
POST http://localhost:3000/api/managers/employees
Content-Type: application/json
Authorization: Bearer YOUR_MANAGER_JWT_TOKEN

{
  "name": "Jane Employee",
  "email": "employee@example.com",
  "password": "employee123",
  "phone": "+1234567892",
  "position": "Developer",
  "employeeId": "EMP001",
  "salary": 50000
}
```

## 🔐 Authentication Flow

1. **Login**: Send credentials to appropriate login endpoint
2. **Receive JWT**: Server returns JWT token and user info
3. **Store Token**: Save token in localStorage/sessionStorage
4. **Include in Requests**: Add `Authorization: Bearer <token>` header
5. **Token Validation**: Server validates token on protected routes

## 🎨 Web Interface

### **Login Page**
- Access: `http://localhost:3000/login`
- Features: Role selection, password visibility toggle, forgot password
- Responsive design with Bootstrap 5

### **Dashboard**
- Access: `http://localhost:3000/dashboard`
- Features: Stats cards, API documentation, quick actions
- Role-based content

## 📧 Email Configuration

### **Gmail Setup**
1. Enable 2-factor authentication
2. Generate app password
3. Update `.env` with credentials:
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

### **Other Email Providers**
Update SMTP settings in `.env` according to your provider.

## 🛡️ Security Best Practices

- **Environment Variables**: Never commit `.env` to version control
- **JWT Secrets**: Use strong, unique secrets in production
- **Password Hashing**: bcrypt with cost factor 12
- **Rate Limiting**: Configured for auth endpoints
- **Input Validation**: All inputs validated and sanitized
- **HTTPS**: Use HTTPS in production
- **Database Security**: Use MongoDB authentication

## 🚀 Production Deployment

### **Environment Setup**
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/admin_panel
JWT_SECRET=your_production_jwt_secret_very_long_and_secure
SESSION_SECRET=your_production_session_secret_very_long_and_secure
```

### **PM2 Deployment**
```bash
npm install -g pm2
pm2 start server.js --name "admin-panel"
pm2 startup
pm2 save
```

## 🐛 Troubleshooting

### **Common Issues**

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGO_URI in `.env`
   - Verify network connectivity

2. **JWT Token Issues**
   - Check JWT_SECRET in `.env`
   - Verify token format in requests
   - Check token expiry

3. **Email Not Sending**
   - Verify email credentials
   - Check firewall/network settings
   - Test with different SMTP provider

4. **Permission Errors**
   - Verify user roles
   - Check middleware configuration
   - Review route protection

## 📝 API Response Format

### **Success Response**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "token": "jwt_token_here" // for auth endpoints
}
```

### **Error Response**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ] // for validation errors
}
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the troubleshooting section
- Review API documentation at `/api`
- Check server logs for errors
- Verify environment configuration

---

**Built with ❤️ using Node.js, Express, MongoDB, and modern web technologies.**
