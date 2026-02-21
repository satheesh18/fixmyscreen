# FixMyScren

AI-powered Chrome extension for web accessibility.

## Project Structure

```
accessiweb/
├── backend/              # FastAPI backend server
│   ├── main.py          # API endpoints
│   ├── requirements.txt # Python dependencies
│   ├── .env.example     # Environment variables template
│   └── README.md        # Backend documentation
│
└── extension/           # Chrome extension
    ├── manifest.json    # Extension manifest
    ├── background.js    # Service worker
    ├── content.js       # Content script (runs on pages)
    ├── content.css      # Content styles
    ├── popup.html       # Extension popup UI
    ├── popup.js         # Popup logic
    ├── popup.css        # Popup styles
    ├── options.html     # Settings page
    ├── options.js       # Settings logic
    ├── options.css      # Settings styles
    ├── icons/           # Extension icons
    └── README.md        # Extension documentation
```

## Quick Start

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
python main.py
```

Backend will run on `http://localhost:8000`

### 2. Extension Installation

1. Open Chrome: `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `extension` folder

### 3. Configure API Keys

Add your API keys to `backend/.env`:

```env
# Get from AWS Console → Bedrock → API Keys
BEDROCK_API_KEY=ABSK...your_bedrock_api_key
AWS_REGION=us-east-1
```

**Need help getting your Bedrock API key?** See [GET_BEDROCK_KEY.md](GET_BEDROCK_KEY.md)

## Features

### Phase 1 & 2 (Core Features)

✅ **Color Transformation** (Bedrock AI)
- Color blindness support (Protanopia, Deuteranopia, Tritanopia)
- Contrast enhancement
- Dark mode
- AI-powered intelligent color mapping

✅ **Dyslexia Mode**
- Dyslexia-friendly fonts
- Adjustable spacing (letter, word, line)
- Visual clutter reduction

✅ **Text Simplification** (Bedrock AI)
- Adjustable reading levels (grade 3-12)
- Complex text simplification
- Bullet point conversion

✅ **Voice Features** (Minimax + Chrome TTS)
- Text-to-speech
- Voice navigation
- Keyboard shortcuts

✅ **Motor Assistance**
- Enlarged click targets
- Enhanced keyboard navigation
- Focus indicators

✅ **Datadog Tracing**
- Accessibility transformation tracking
- Before/after metrics
- User interaction analytics

### Customization

- Quick accessibility profiles
- Granular per-feature settings
- Per-site preferences
- Import/export settings

## Technology Stack

- **Frontend**: Chrome Extension (Vanilla JS)
- **Backend**: Python FastAPI
- **AI/ML**: AWS Bedrock (Claude 3 Sonnet)
- **Voice**: Minimax Voice Model + Chrome TTS
- **Analytics**: Datadog
- **Testing**: TestSprite (Phase 3)

## API Endpoints

- `POST /api/transform-colors` - Color transformation
- `POST /api/simplify-text` - Text simplification
- `POST /api/text-to-speech` - TTS conversion
- `POST /api/trace` - Send analytics traces
- `POST /api/analyze-page` - Page accessibility analysis
- `GET /api/health` - Health check

## Development

### Backend Development

```bash
cd backend
python main.py
# API docs: http://localhost:8000/docs
```

### Extension Development

1. Make changes to extension files
2. Go to `chrome://extensions/`
3. Click reload icon on FixMyScren extension
4. Test on any webpage

### Testing

- Test color transformations on colorful websites
- Test text simplification on news articles
- Test voice features with keyboard shortcuts
- Test motor assistance on forms and buttons

## Hackathon Notes

- Backend runs on localhost (no deployment needed)
- Extension calls localhost:8000
- All API keys in `.env` file
- Quick profile switching for demos
- Real-time page transformation

## TODO (Phase 3 - If Time Permits)

- [ ] TestSprite integration
- [ ] Advanced Datadog dashboards
- [ ] Minimax API integration (currently using Chrome TTS)
- [ ] Per-element transformation controls
- [ ] Accessibility score calculation
- [ ] User feedback collection

## License

MIT License - Hackathon Project
