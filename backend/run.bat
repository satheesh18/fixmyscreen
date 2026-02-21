@echo off
REM FixMyScren Backend Quick Start Script for Windows

echo ==================================
echo FixMyScren Backend Setup
echo ==================================

REM Check if .env exists
if not exist .env (
    echo WARNING: .env file not found!
    echo Creating from .env.example...
    copy .env.example .env
    echo Created .env file
    echo.
    echo IMPORTANT: Edit .env and add your API keys!
    echo    AWS_ACCESS_KEY_ID=your_key
    echo    AWS_SECRET_ACCESS_KEY=your_secret
    echo.
    pause
)

REM Check if virtual environment exists
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
    echo Virtual environment created
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing dependencies...
pip install -r requirements.txt

echo.
echo ==================================
echo Starting FixMyScren Backend...
echo ==================================
echo.
echo API will be available at:
echo   http://localhost:8000
echo   http://localhost:8000/docs (API documentation)
echo.
echo Press Ctrl+C to stop the server
echo.

REM Run the server
python main.py
