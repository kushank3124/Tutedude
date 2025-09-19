@echo off
echo.
echo ========================================
echo   Tutedude Proctoring System Setup
echo ========================================
echo.

echo 📦 Installing dependencies...
call npm install

echo.
echo 📁 Creating directories...
if not exist "uploads" mkdir uploads
if not exist "reports" mkdir reports

echo.
echo 🔧 Setting up environment...
if not exist ".env" (
    copy env.example .env
    echo ✅ Created .env file from template
    echo ⚠️  Please edit .env file with your MongoDB connection string
)

echo.
echo 🗄️  MongoDB Setup Required:
echo    1. Install MongoDB Community Server
echo    2. Start MongoDB service
echo    3. Or use MongoDB Atlas (cloud)
echo.

echo 🚀 Starting application...
echo    Open http://localhost:3000 in your browser
echo    Make sure to allow camera permissions
echo.

pause
npm start
