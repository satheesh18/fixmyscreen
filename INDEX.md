# FixMyScren Documentation Index

Welcome to FixMyScren! This index will help you navigate all documentation.

## 🚀 Getting Started

Start here if you're new to the project:

1. **[README.md](README.md)** - Project overview and quick introduction
2. **[SETUP.md](SETUP.md)** - Complete setup instructions
3. **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - One-page cheat sheet

## 📚 Core Documentation

### For Developers

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture and design
  - Component overview
  - Data flow diagrams
  - Technology choices
  - Security architecture
  - Performance optimizations

- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Technical summary
  - What we built
  - Tech stack details
  - File structure
  - API endpoints
  - Key features

### For Users

- **[FEATURES.md](FEATURES.md)** - Detailed feature showcase
  - Color transformation
  - Dyslexia mode
  - Text simplification
  - Voice features
  - Motor assistance
  - Quick profiles

## 🎤 Presentation Materials

### For Hackathon Demo

- **[DEMO.md](DEMO.md)** - Complete demo guide
  - Demo flow (5-7 minutes)
  - Talking points
  - Best websites for demo
  - Question handling
  - Backup plans

- **[HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md)** - Pre-demo checklist
  - Setup verification
  - Testing checklist
  - Presentation materials
  - Emergency contacts
  - Time allocation

## 🔧 Technical Documentation

### Backend

- **[backend/README.md](backend/README.md)** - Backend documentation
  - Setup instructions
  - API endpoints
  - Running the server
  - API documentation link

- **[backend/main.py](backend/main.py)** - FastAPI application
  - All API endpoints
  - Bedrock integration
  - Error handling
  - CORS configuration

- **[backend/test_api.py](backend/test_api.py)** - API test suite
  - Health check test
  - Feature tests
  - Integration tests

### Extension

- **[extension/README.md](extension/README.md)** - Extension documentation
  - Installation guide
  - Usage instructions
  - Keyboard shortcuts
  - Privacy information

- **[extension/manifest.json](extension/manifest.json)** - Extension configuration
  - Permissions
  - Content scripts
  - Background worker
  - Icons

## 📖 Component Documentation

### Extension Components

| File | Purpose | Documentation |
|------|---------|---------------|
| `background.js` | Service worker, API calls | Inline comments |
| `content.js` | Page transformation logic | Inline comments |
| `popup.js` | Extension popup UI logic | Inline comments |
| `options.js` | Settings page logic | Inline comments |

### Backend Components

| File | Purpose | Documentation |
|------|---------|---------------|
| `main.py` | FastAPI app, all endpoints | Inline docstrings |
| `test_api.py` | API testing | Inline comments |
| `requirements.txt` | Python dependencies | Package list |

## 🎯 Quick Navigation

### I want to...

**...set up the project**
→ [SETUP.md](SETUP.md)

**...understand the architecture**
→ [ARCHITECTURE.md](ARCHITECTURE.md)

**...prepare for demo**
→ [DEMO.md](DEMO.md) + [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md)

**...learn about features**
→ [FEATURES.md](FEATURES.md)

**...get quick reference**
→ [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

**...understand the code**
→ [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) + [ARCHITECTURE.md](ARCHITECTURE.md)

**...test the API**
→ [backend/test_api.py](backend/test_api.py)

**...customize settings**
→ [extension/options.html](extension/options.html)

## 📁 File Structure Overview

```
accessiweb/
│
├── 📄 Documentation (You are here!)
│   ├── INDEX.md                    # This file
│   ├── README.md                   # Main overview
│   ├── SETUP.md                    # Setup guide
│   ├── DEMO.md                     # Demo guide
│   ├── FEATURES.md                 # Feature showcase
│   ├── ARCHITECTURE.md             # Technical architecture
│   ├── PROJECT_SUMMARY.md          # Project summary
│   ├── QUICK_REFERENCE.md          # Quick reference
│   └── HACKATHON_CHECKLIST.md      # Demo checklist
│
├── 🔧 Backend
│   ├── main.py                     # FastAPI application
│   ├── requirements.txt            # Dependencies
│   ├── .env.example                # Environment template
│   ├── test_api.py                 # Test suite
│   ├── run.sh                      # Quick start (Unix)
│   ├── run.bat                     # Quick start (Windows)
│   └── README.md                   # Backend docs
│
└── 🎨 Extension
    ├── manifest.json               # Extension config
    ├── background.js               # Service worker
    ├── content.js                  # Page transformation
    ├── content.css                 # Injected styles
    ├── popup.html/js/css           # Extension popup
    ├── options.html/js/css         # Settings page
    ├── icons/                      # Extension icons
    └── README.md                   # Extension docs
```

## 🎓 Learning Path

### Beginner Path
1. Read [README.md](README.md) for overview
2. Follow [SETUP.md](SETUP.md) to get running
3. Use [QUICK_REFERENCE.md](QUICK_REFERENCE.md) as guide
4. Explore [FEATURES.md](FEATURES.md) to understand capabilities

### Developer Path
1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for technical overview
2. Study [ARCHITECTURE.md](ARCHITECTURE.md) for design details
3. Review code in `backend/main.py` and `extension/content.js`
4. Run tests with `backend/test_api.py`

### Presenter Path
1. Review [DEMO.md](DEMO.md) for presentation flow
2. Check [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md) before demo
3. Study [FEATURES.md](FEATURES.md) for talking points
4. Keep [QUICK_REFERENCE.md](QUICK_REFERENCE.md) handy during demo

## 🔍 Search Guide

### Find Information About...

**API Endpoints**
- [backend/main.py](backend/main.py) - Implementation
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - List
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Quick reference

**Features**
- [FEATURES.md](FEATURES.md) - Detailed descriptions
- [README.md](README.md) - Overview
- [extension/content.js](extension/content.js) - Implementation

**Setup**
- [SETUP.md](SETUP.md) - Detailed instructions
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Quick start
- [backend/README.md](backend/README.md) - Backend setup

**Architecture**
- [ARCHITECTURE.md](ARCHITECTURE.md) - Complete architecture
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Summary
- Code files - Implementation

**Demo**
- [DEMO.md](DEMO.md) - Demo guide
- [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md) - Checklist
- [FEATURES.md](FEATURES.md) - Feature details

## 📞 Support Resources

### Troubleshooting
- [SETUP.md](SETUP.md) - Troubleshooting section
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Common issues
- [backend/test_api.py](backend/test_api.py) - Test your setup

### Configuration
- [backend/.env.example](backend/.env.example) - Environment variables
- [extension/manifest.json](extension/manifest.json) - Extension config
- [extension/options.html](extension/options.html) - User settings

### Testing
- [backend/test_api.py](backend/test_api.py) - Backend tests
- Browser console (F12) - Extension debugging
- http://localhost:8000/docs - API documentation

## 🎯 Quick Links

### URLs
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Extensions: chrome://extensions/

### Commands
```bash
# Start backend
cd backend && python main.py

# Test backend
cd backend && python test_api.py

# Quick start (Unix)
cd backend && ./run.sh

# Quick start (Windows)
cd backend && run.bat
```

## 📊 Documentation Stats

- **Total Documentation Files**: 10
- **Total Code Files**: 15
- **Total Lines of Documentation**: ~3000+
- **Total Lines of Code**: ~2000+
- **Setup Time**: ~7 minutes
- **Demo Time**: 5-7 minutes

## 🎨 Visual Guides

### Architecture Diagrams
See [ARCHITECTURE.md](ARCHITECTURE.md) for:
- System overview diagram
- Component interaction diagram
- Data flow diagrams
- Deployment architecture

### Feature Screenshots
Prepare your own by:
1. Following [SETUP.md](SETUP.md)
2. Testing features on demo sites
3. Taking before/after screenshots

## 🚀 Next Steps

### After Reading This Index

1. **New to project?** → Start with [README.md](README.md)
2. **Ready to code?** → Follow [SETUP.md](SETUP.md)
3. **Preparing demo?** → Read [DEMO.md](DEMO.md)
4. **Need quick info?** → Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

### During Development

- Keep [QUICK_REFERENCE.md](QUICK_REFERENCE.md) open
- Refer to [ARCHITECTURE.md](ARCHITECTURE.md) for design decisions
- Use [backend/test_api.py](backend/test_api.py) to verify changes

### Before Demo

- Review [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md)
- Practice with [DEMO.md](DEMO.md)
- Study [FEATURES.md](FEATURES.md) for talking points

## 📝 Contributing

When adding new features:
1. Update relevant code files
2. Update [FEATURES.md](FEATURES.md)
3. Update [ARCHITECTURE.md](ARCHITECTURE.md) if needed
4. Update [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
5. Add tests to [backend/test_api.py](backend/test_api.py)

## 🎉 You're Ready!

You now have a complete map of the FixMyScren documentation. Pick your path and dive in!

**Happy coding! 🚀**

---

*Last updated: Hackathon 2024*
*Project: FixMyScren - AI-Powered Web Accessibility*
