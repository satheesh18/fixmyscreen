#!/bin/bash

# FixMyScren Backend Quick Start Script

echo "=================================="
echo "FixMyScren Backend Setup"
echo "=================================="

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found!"
    echo "Creating from .env.example..."
    cp .env.example .env
    echo "✓ Created .env file"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env and add your API keys!"
    echo "   AWS_ACCESS_KEY_ID=your_key"
    echo "   AWS_SECRET_ACCESS_KEY=your_secret"
    echo ""
    read -p "Press Enter after you've added your keys..."
fi

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo "✓ Virtual environment created"
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing dependencies..."
pip install -r requirements.txt

echo ""
echo "=================================="
echo "Starting FixMyScren Backend..."
echo "=================================="
echo ""
echo "API will be available at:"
echo "  http://localhost:8000"
echo "  http://localhost:8000/docs (API documentation)"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Run the server
python main.py
