@echo off
echo Creating Admin Panel project structure...

REM Create main directories
mkdir config
mkdir controllers
mkdir middleware
mkdir models
mkdir routes
mkdir views
mkdir public
mkdir public\css
mkdir public\js

REM Create empty files
echo. > config\db.js
echo. > config\passport.js
echo. > controllers\adminController.js
echo. > controllers\managerController.js
echo. > controllers\employeeController.js
echo. > middleware\authMiddleware.js
echo. > middleware\roleMiddleware.js
echo. > models\Admin.js
echo. > models\Manager.js
echo. > models\Employee.js
echo. > routes\adminRoutes.js
echo. > routes\managerRoutes.js
echo. > routes\employeeRoutes.js
echo. > views\login.ejs
echo. > views\dashboard.ejs
echo. > views\admin-dashboard.ejs
echo. > views\manager-dashboard.ejs
echo. > views\employee-dashboard.ejs
echo. > views\profile.ejs
echo. > public\css\style.css
echo. > .env
echo. > package.json
echo. > server.js
echo. > README.md

echo Project structure created successfully!
echo Run 'npm install' after populating package.json
pause
