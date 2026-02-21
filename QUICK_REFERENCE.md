# FixMyScren Quick Reference Card

## 🚀 Quick Start

```bash
# 1. Start Backend
cd backend
python main.py

# 2. Load Extension
chrome://extensions/ → Load unpacked → select extension/

# 3. Test
Visit any website → Click extension icon → Enable features
```

## 📁 Project Structure

```
accessiweb/
├── backend/           # FastAPI server
│   ├── main.py       # All API endpoints
│   ├── .env          # Your API keys (create this!)
│   └── test_api.py   # Test suite
│
└── extension/        # Chrome extension
    ├── manifest.json # Extension config
    ├── background.js # API communication
    ├── content.js    # Page transformation
    ├── popup.*       # Extension popup
    └── options.*     # Settings page
```

## 🔑 Required API Keys

Add to `backend/.env`:
```env
BEDROCK_API_KEY=ABSK...your_key
AWS_REGION=us-east-1
```

Get your Bedrock API key from AWS Console → Bedrock → API Keys

## 🎯 Core Features

| Feature | What It Does | Key Tech |
|---------|-------------|----------|
| Color Transform | Adjusts colors for color blindness | Bedrock AI |
| Dyslexia Mode | Special font + spacing | CSS injection |
| Text Simplify | Makes text easier to read | Bedrock AI |
| Voice | Reads text aloud | Minimax + Chrome TTS |
| Motor Assist | Larger click targets | CSS injection |

## ⌨️ Keyboard Shortcuts

- `Alt + R` - Read selected text
- `Alt + A` - Read entire page

## 🔗 Important URLs

- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Extensions: chrome://extensions/

## 🧪 Testing Commands

```bash
# Test backend
cd backend
python test_api.py

# Check health
curl http://localhost:8000/api/health
```

## 🎨 Accessibility Profiles

| Profile | Features Enabled |
|---------|-----------------|
| Color Blind | Color transform + high contrast |
| Dyslexia | Special font + text simplify |
| Low Vision | High contrast + voice |
| Cognitive | Text simplify + voice |
| Motor | Large targets + voice |

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check .env file exists with BEDROCK_API_KEY |
| Extension not loading | Check chrome://extensions/ for errors |
| Features not working | Verify backend is running |
| CORS errors | Backend should be on localhost:8000 |
| No API response | Check browser console (F12) |
| Bedrock auth error | Verify API key is correct and not expired |

## 📊 API Endpoints

```
POST /api/transform-colors    # Color transformation
POST /api/simplify-text       # Text simplification  
POST /api/text-to-speech      # Voice synthesis
POST /api/trace               # Analytics
POST /api/analyze-page        # Page analysis
GET  /api/health              # Health check
```

## 🎤 Demo Script (30 seconds)

1. "This is FixMyScren - AI-powered accessibility"
2. Open extension → Select profile
3. Show 2-3 features transforming page
4. "Uses AWS Bedrock AI for intelligent transformations"
5. "Helps millions with disabilities access the web"

## 📝 Key Talking Points

- **AI-Powered**: Not just CSS - understands content
- **Comprehensive**: 6+ accessibility needs in one tool
- **Customizable**: Profiles + granular controls
- **Privacy-First**: Your keys, your data
- **Real Impact**: Helps 1B+ people worldwide

## 🔧 File Locations

| What | Where |
|------|-------|
| Bedrock API key | `backend/.env` |
| Backend code | `backend/main.py` |
| Extension logic | `extension/content.js` |
| Settings UI | `extension/options.html` |
| Popup UI | `extension/popup.html` |

## 📚 Documentation Files

- `README.md` - Main overview
- `SETUP.md` - Detailed setup
- `DEMO.md` - Presentation guide
- `PROJECT_SUMMARY.md` - Technical details
- `HACKATHON_CHECKLIST.md` - Pre-demo checklist

## 💡 Pro Tips

1. Test everything 5 minutes before demo
2. Have 2-3 backup websites ready
3. Zoom browser to 125% for visibility
4. Clear console before demo
5. Keep backend terminal visible
6. Practice profile switching

## 🆘 Emergency Recovery

**If demo breaks:**
1. Show code architecture
2. Walk through API docs
3. Explain technical decisions
4. Show settings interface

**If backend fails:**
- Show API endpoint code
- Explain Bedrock integration
- Discuss architecture

**If extension fails:**
- Show options page UI
- Walk through manifest.json
- Explain content script logic

## 📞 Quick Checks

Before demo:
- [ ] Backend running (check http://localhost:8000)
- [ ] Extension loaded (check chrome://extensions/)
- [ ] Test one feature end-to-end
- [ ] Browser console clear
- [ ] Demo sites bookmarked

## 🎯 Success Metrics

- All features working ✓
- Clean UI ✓
- AI integration ✓
- Documentation ✓
- Real impact ✓

---

**Print this page for quick reference during hackathon!** 📄
