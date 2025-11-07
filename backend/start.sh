#!/bin/bash

# Material Kit React Backend Startup Script

set -e

echo "========================================"
echo "Material Kit React Backend Startup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 20 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Check if PostgreSQL is running
if ! pg_isready -q -h localhost -p 5432 -U steven
then
    echo "❌ PostgreSQL is not running or not accessible."
    echo "Please ensure PostgreSQL is installed and configured correctly."
    echo "Refer to DEPLOYMENT.md for installation instructions."
    exit 1
fi

echo "✅ PostgreSQL is running and accessible"
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🚀 Starting backend server..."
echo ""

# Start the server
npm run dev
