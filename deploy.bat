@echo off
echo 🚀 Deploying Tutedude Proctoring System...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16 or higher.
    pause
    exit /b 1
)

REM Install dependencies
echo 📦 Installing dependencies...
npm install

REM Create necessary directories
echo 📁 Creating directories...
if not exist "uploads" mkdir uploads
if not exist "reports" mkdir reports

REM Set environment variables
echo 🔧 Setting up environment...
if not exist ".env" (
    copy env.example .env
    echo ✅ Created .env file from template
)

REM Build the application
echo 🔨 Building application...
npm run build

REM Start the application
echo 🎯 Starting application...
echo ✅ Application is running on http://localhost:3000
echo 📊 Make sure MongoDB is running on mongodb://localhost:27017

echo 🔄 Starting application...
npm start

pause
