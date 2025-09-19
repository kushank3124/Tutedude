#!/bin/bash

echo "🚀 Deploying Tutedude Proctoring System..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check if MongoDB is running
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not found. Please install MongoDB or use Docker."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p uploads reports

# Set environment variables
echo "🔧 Setting up environment..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "✅ Created .env file from template"
fi

# Build the application
echo "🔨 Building application..."
npm run build

# Start the application
echo "🎯 Starting application..."
echo "✅ Application is running on http://localhost:3000"
echo "📊 MongoDB should be running on mongodb://localhost:27017"

# Start with PM2 if available
if command -v pm2 &> /dev/null; then
    echo "🔄 Starting with PM2..."
    pm2 start server.js --name "proctoring-system"
    echo "✅ Application started with PM2"
else
    echo "🔄 Starting with Node.js..."
    npm start
fi
