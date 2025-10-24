@echo off
echo 🚀 Setting up Giga AI Backend...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.7+ and try again.
    pause
    exit /b 1
)

REM Create virtual environment if it doesn't exist
if not exist "backend\venv" (
    echo 📦 Creating Python virtual environment...
    cd backend
    python -m venv venv
    cd ..
)

REM Activate virtual environment and install dependencies
echo 📚 Installing Python dependencies...
cd backend
call venv\Scripts\activate.bat
pip install -r requirements.txt

echo ✅ Backend setup complete!
echo.
echo 🌟 Starting the backend server...
echo 🌐 Backend will be available at: http://localhost:5000
echo 📡 API endpoints:
echo    POST /api/chat - Generate AI responses
echo    GET /api/models - Get available models
echo    GET /api/health - Health check
echo.
echo 🎯 The frontend will automatically detect and use the backend!
echo.

REM Start the backend server
python app.py

pause