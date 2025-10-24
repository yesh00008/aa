#!/bin/bash

echo "🚀 Setting up Giga AI Backend..."

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.7+ and try again."
    exit 1
fi

# Create virtual environment if it doesn't exist
if [ ! -d "backend/venv" ]; then
    echo "📦 Creating Python virtual environment..."
    cd backend
    python -m venv venv
    cd ..
fi

# Activate virtual environment and install dependencies
echo "📚 Installing Python dependencies..."
cd backend

# Activate virtual environment (Windows)
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

# Install requirements
pip install -r requirements.txt

echo "✅ Backend setup complete!"
echo ""
echo "🌟 To start the backend server:"
echo "   cd backend"
echo "   python app.py"
echo ""
echo "🌐 The backend will be available at: http://localhost:5000"
echo "📡 API endpoints:"
echo "   POST /api/chat - Generate AI responses"
echo "   GET /api/models - Get available models"
echo "   GET /api/health - Health check"
echo ""
echo "🎯 The frontend will automatically detect and use the backend when available!"