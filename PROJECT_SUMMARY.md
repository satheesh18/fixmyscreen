# FixMyScren - Project Summary

## What We Built

A Chrome extension that uses AI to make any website accessible for users with:
- Color blindness
- Dyslexia  
- Low vision
- Light sensitivity
- Cognitive processing challenges
- Motor impairments

## Architecture

```
┌─────────────────┐
│  Chrome Browser │
│                 │
│  ┌───────────┐  │      ┌──────────────┐
│  │ Extension │◄─┼─────►│ FastAPI      │
│  │           │  │      │ Backend      │
│  │ - Popup   │  │      │ (localhost)  │
│  │ - Content │  │      └──────┬───────┘
│  │ - Options │  │             │
│  └───────────┘  │             │
└─────────────────┘             │
                                │
                    ┌───────────┴────────────┐
                    │                        │
              ┌─────▼──────┐        ┌───────▼────────┐
              │ AWS Bedrock│        │ Minimax Voice  │
              │ (Claude 3) │        │ + Chrome TTS   │
              └────────────┘        └────────────────┘
                    │
              ┌─────▼──────┐
              │  Datadog   │
              │  Tracing   │
              └────────────┘
```

## Tech Stack

### Frontend (Chrome Extension)
- Vanilla JavaScript (no frameworks - fast & lightweight)
- Chrome Extension Manifest V3
- Chrome Storage API for settings sync
- Chrome TTS API for voice fallback

### Backend (FastAPI)
- Python 3.8+
- FastAPI (async, high performance)
- Boto3 (AWS SDK)
- Uvicorn (ASGI server)

### AI/ML Services
- **AWS Bedrock** - Claude 3 Sonnet for:
  - Intelligent color transformation
  - Context-aware text simplification
  - Page accessibility analysis
  
- **Minimax Voice Model** - Natural text-to-speech
  - Voice navigation
  - Hands-free browsing

### Analytics
- **Datadog** - Accessibility transformation tracking
  - Before/after metrics
  - Feature usage analytics
  - Performance monitoring

## Key Features Implemented

### ✅ Phase 1 & 2 (Complete)

1. **Smart Color Transformation**
   - AI analyzes page context
   - Supports 3 types of color blindness
   - Adjustable contrast levels
   - Dark mode with intelligent filtering

2. **Dyslexia-Friendly Mode**
   - OpenDyslexic font
   - Customizable spacing (letter, word, line)
   - Visual clutter reduction
   - Focus mode

3. **Cognitive Simplification**
   - AI-powered text simplification
   - Adjustable reading levels (grade 3-12)
   - Bullet point conversion
   - Content summarization

4. **Voice Accessibility**
   - Text-to-speech (Minimax + Chrome TTS)
   - Voice navigation commands
   - Adjustable speech rate
   - Keyboard shortcuts (Alt+R, Alt+A)

5. **Motor Impairment Support**
   - Enlarged click targets (WCAG compliant)
   - Enhanced keyboard navigation
   - Prominent focus indicators
   - Voice-controlled clicking

6. **Customization System**
   - 5 quick accessibility profiles
   - Granular per-feature settings
   - Per-site preferences
   - Import/export settings (JSON)

7. **Analytics & Monitoring**
   - Datadog trace integration
   - Transformation tracking
   - Performance metrics
   - User interaction insights

## File Structure

```
accessiweb/
├── backend/
│   ├── main.py              # FastAPI app with all endpoints
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment template
│   ├── test_api.py         # API test suite
│   ├── run.sh              # Quick start (Unix)
│   ├── run.bat             # Quick start (Windows)
│   └── README.md
│
├── extension/
│   ├── manifest.json        # Extension configuration
│   ├── background.js        # Service worker (API calls)
│   ├── content.js          # Page transformation logic
│   ├── content.css         # Injected styles
│   ├── popup.html/js/css   # Extension popup UI
│   ├── options.html/js/css # Settings page
│   ├── icons/              # Extension icons
│   └── README.md
│
├── README.md               # Main documentation
├── SETUP.md               # Setup instructions
├── DEMO.md                # Demo guide
├── PROJECT_SUMMARY.md     # This file
└── .gitignore
```

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/` | GET | API info |
| `/api/health` | GET | Health check |
| `/api/transform-colors` | POST | AI color transformation |
| `/api/simplify-text` | POST | AI text simplification |
| `/api/text-to-speech` | POST | Voice synthesis |
| `/api/trace` | POST | Send analytics |
| `/api/analyze-page` | POST | Page accessibility analysis |

## Setup Time

- **Backend**: 5 minutes (install deps, add keys, run)
- **Extension**: 2 minutes (load unpacked in Chrome)
- **Total**: ~7 minutes to fully operational

## Testing

```bash
# Test backend
cd backend
python test_api.py

# Manual testing
1. Visit any website
2. Click extension icon
3. Enable features
4. Verify transformations
```

## What Makes It Special

1. **AI-Powered Intelligence**: Not just CSS filters - understands content context
2. **Comprehensive**: Addresses 6+ different accessibility needs
3. **Customizable**: Granular controls + quick profiles
4. **Real-time**: Instant transformations as you browse
5. **Privacy-First**: Your API keys, your data
6. **Production-Ready**: Clean code, error handling, documentation

## Hackathon Considerations

### Completed
- ✅ Core accessibility features
- ✅ AI integration (Bedrock)
- ✅ Voice features (Chrome TTS fallback)
- ✅ Analytics framework (Datadog)
- ✅ Full UI (popup + options)
- ✅ Documentation (README, SETUP, DEMO)
- ✅ Test suite

### Future Enhancements (Phase 3)
- TestSprite integration
- Full Minimax API integration
- Advanced Datadog dashboards
- Community profile sharing
- Mobile browser support
- Offline mode with local models

## Demo Highlights

1. **Visual Impact**: Color transformations are immediately visible
2. **AI Showcase**: Text simplification shows AI in action
3. **User Experience**: Clean, intuitive interface
4. **Technical Depth**: Show API docs, architecture
5. **Real-world Value**: Addresses actual accessibility needs

## Target Users

- **8% of men** have color blindness
- **10-15% of population** has dyslexia
- **Millions** with low vision, cognitive, or motor challenges
- **Everyone** benefits from better readability

## Business Potential

- Browser extension marketplace
- Enterprise accessibility compliance
- Educational institutions
- Government websites (ADA compliance)
- Healthcare portals

## Team Roles (Suggested)

- **Presenter**: Demo the extension, explain features
- **Technical**: Explain architecture, AI integration
- **Impact**: Discuss accessibility statistics, user needs

## Quick Start Commands

```bash
# Backend
cd backend
./run.sh  # or run.bat on Windows

# Test
python test_api.py

# Extension
1. chrome://extensions/
2. Load unpacked → select extension folder
3. Done!
```

## Success Metrics

- All core features working
- Clean, professional UI
- Smooth demo experience
- Clear documentation
- Impressive AI capabilities
- Real accessibility impact

---

**Built for hackathon. Built for impact. Built for everyone.** ♿
