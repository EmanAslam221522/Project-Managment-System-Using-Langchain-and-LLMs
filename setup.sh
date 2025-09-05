#!/bin/bash

echo "🚀 Setting up AI-Powered Project Management System..."
echo "=================================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Python and Node.js are installed"

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "🐍 Creating Python virtual environment..."
    python3 -m venv venv
    echo "✅ Virtual environment created"
else
    echo "✅ Virtual environment already exists"
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install Python dependencies
echo "📦 Installing Python dependencies..."
pip install --upgrade pip
pip install -r backend/requirements.txt
echo "✅ Python dependencies installed"

# Install Node.js dependencies
echo "📦 Installing Node.js dependencies..."
cd frontend
npm install
cd ..
echo "✅ Node.js dependencies installed"

# Create environment configuration
echo "⚙️ Setting up environment configuration..."
if [ ! -f "backend/.env" ]; then
    cat > backend/.env << EOF
# API Keys - Replace with your actual keys
GEMINI_API_KEY=your_gemini_api_key_here
GROK_API_KEY=your_grok_api_key_here
OPENAI_API_KEY=your_openai_api_key_here

# Database
DATABASE_URL=sqlite:///./pms.db

# JWT Secret - Change this to a secure random string
JWT_SECRET_KEY=your_super_secret_jwt_key_here_change_this_in_production
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=30

# App Settings
DEBUG=True
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:8000
EOF
    echo "✅ Environment file created at backend/.env"
else
    echo "✅ Environment file already exists"
fi

# Make scripts executable
chmod +x start_backend.sh
chmod +x start_frontend.sh
echo "✅ Startup scripts made executable"

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Edit backend/.env and add your API keys"
echo "2. Start the backend: ./start_backend.sh"
echo "3. Start the frontend: ./start_frontend.sh (in a new terminal)"
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "🔑 Get API keys from:"
echo "   - Gemini: https://makersuite.google.com/app/apikey"
echo "   - OpenAI: https://platform.openai.com/api-keys"
echo "   - Grok: https://x.ai/ (when available)"
echo ""
echo "📚 API Documentation: http://localhost:8000/docs"
echo "🔧 Health Check: http://localhost:8000/health"
