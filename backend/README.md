# FixMyScren Backend

FastAPI backend for FixMyScren Chrome Extension.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Get your Bedrock API Key:
   - Go to AWS Console → Amazon Bedrock
   - Click "API Keys" in the left sidebar
   - Click "Create API key"
   - Choose "Long-term" and set expiration
   - Copy the API key (starts with `ABSK...`)

3. Create `.env` file and add your Bedrock API key:
```bash
cp .env.example .env
# Edit .env and add:
# BEDROCK_API_KEY=ABSK...your_key_here
# AWS_REGION=us-east-1
```

4. Run the server:
```bash
python main.py
```

Server will run on `http://localhost:8000`

## API Endpoints

- `GET /` - API info
- `GET /api/health` - Health check
- `POST /api/transform-colors` - Color transformation for accessibility
- `POST /api/simplify-text` - Text simplification
- `POST /api/text-to-speech` - Text to speech conversion
- `POST /api/trace` - Send Datadog traces
- `POST /api/analyze-page` - Analyze page for accessibility

## API Documentation

Visit `http://localhost:8000/docs` for interactive API documentation.
