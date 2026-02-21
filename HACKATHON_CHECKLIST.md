# FixMyScren Hackathon Checklist

## Pre-Demo Setup (30 minutes before)

### Backend
- [ ] Navigate to `backend` folder
- [ ] Create `.env` file from `.env.example`
- [ ] Add AWS Bedrock credentials to `.env`
- [ ] Add Datadog API key (optional)
- [ ] Add Minimax API key (optional)
- [ ] Run `pip install -r requirements.txt`
- [ ] Start backend: `python main.py`
- [ ] Verify running at http://localhost:8000
- [ ] Test API: `python test_api.py`

### Extension
- [ ] Open Chrome: `chrome://extensions/`
- [ ] Enable "Developer mode"
- [ ] Click "Load unpacked"
- [ ] Select `extension` folder
- [ ] Verify extension appears in toolbar
- [ ] Click extension icon - popup should open
- [ ] Open options page - settings should load

### Testing
- [ ] Visit a news website (CNN, BBC)
- [ ] Enable "Dyslexia Mode" - font should change
- [ ] Enable "Color Transformation" - colors should adjust
- [ ] Click "Simplify Now" - text should simplify
- [ ] Press Alt+R with text selected - should read aloud
- [ ] Enable "Motor Assist" - buttons should enlarge
- [ ] Check browser console - no errors

### Demo Preparation
- [ ] Bookmark 2-3 test websites
- [ ] Clear browser console
- [ ] Reset extension to default settings
- [ ] Close unnecessary tabs
- [ ] Zoom browser to 125% for visibility
- [ ] Have API docs ready: http://localhost:8000/docs
- [ ] Review DEMO.md talking points

## During Demo

### Introduction (30s)
- [ ] State problem: web accessibility challenges
- [ ] Introduce solution: AI-powered Chrome extension
- [ ] Mention target users

### Live Demo (3-4 min)
- [ ] Show problematic website
- [ ] Open extension popup
- [ ] Select accessibility profile
- [ ] Demo 3-4 key features:
  - [ ] Dyslexia mode
  - [ ] Color transformation
  - [ ] Text simplification
  - [ ] Voice features

### Technical Deep-Dive (1-2 min)
- [ ] Show architecture diagram
- [ ] Mention AWS Bedrock + Claude 3
- [ ] Show API documentation
- [ ] Explain Datadog tracing

### Wrap-up (30s)
- [ ] Summarize impact
- [ ] Mention future plans
- [ ] Thank judges/audience

## Presentation Materials

- [ ] Laptop fully charged
- [ ] Backup power adapter
- [ ] Internet connection verified
- [ ] Backend running and tested
- [ ] Extension loaded and tested
- [ ] Slides ready (if using)
- [ ] Demo websites bookmarked
- [ ] GitHub repo link ready
- [ ] Contact information ready

## Backup Plans

### If Backend Fails
- [ ] Show code walkthrough instead
- [ ] Explain architecture
- [ ] Show API endpoint definitions
- [ ] Discuss technical decisions

### If Extension Fails
- [ ] Show options page UI
- [ ] Walk through code structure
- [ ] Explain feature logic
- [ ] Show manifest.json

### If Demo Website Fails
- [ ] Have 2-3 backup sites ready
- [ ] Use localhost HTML file
- [ ] Show screenshots/video

## Questions to Prepare For

- [ ] "How is this different from built-in accessibility?"
  - Answer: AI understands context, combines features intelligently

- [ ] "What about privacy?"
  - Answer: Your API keys, no data stored/shared

- [ ] "Performance impact?"
  - Answer: Minimal, async API calls, cached transformations

- [ ] "Can it work offline?"
  - Answer: Currently needs API, future: local models

- [ ] "How accurate is the AI?"
  - Answer: Uses Claude 3 Sonnet, highly accurate, context-aware

- [ ] "What about mobile?"
  - Answer: Chrome extension for now, mobile in future

- [ ] "Cost to run?"
  - Answer: Pay-per-use AWS Bedrock, very affordable

## Post-Demo

- [ ] Share GitHub repo link
- [ ] Provide setup instructions
- [ ] Exchange contact information
- [ ] Note feedback for improvements
- [ ] Thank everyone

## Emergency Contacts

- Backend issues: Check terminal for errors
- Extension issues: Check chrome://extensions/ for errors
- API issues: Check browser console (F12)
- AWS issues: Verify Bedrock access in AWS console

## Final Checks (5 min before)

- [ ] Backend running: http://localhost:8000/health
- [ ] Extension loaded and visible
- [ ] Test one feature end-to-end
- [ ] Browser console clear
- [ ] Presentation mode ready
- [ ] Deep breath, you got this! 🚀

## Time Allocation

**7-minute presentation:**
- 0:00-0:30 - Introduction
- 0:30-4:30 - Live demo
- 4:30-6:00 - Technical details
- 6:00-7:00 - Wrap-up

**5-minute presentation:**
- 0:00-0:30 - Introduction
- 0:30-3:30 - Live demo (focus on 2-3 features)
- 3:30-4:30 - Technical highlights
- 4:30-5:00 - Wrap-up

**3-minute presentation:**
- 0:00-0:20 - Quick intro
- 0:20-2:20 - Fast demo (1-2 features)
- 2:20-3:00 - Impact & tech

## Success Criteria

- [ ] All features demonstrated
- [ ] No major technical issues
- [ ] Clear explanation of AI integration
- [ ] Audience understands the impact
- [ ] Questions answered confidently
- [ ] Professional presentation
- [ ] Team coordination smooth

## Notes Section

Use this space for last-minute notes:

```
API Keys Status:
- AWS Bedrock: [ ]
- Datadog: [ ]
- Minimax: [ ]

Test Results:
- Health check: [ ]
- Color transform: [ ]
- Text simplify: [ ]
- Voice: [ ]

Demo URLs:
1. ___________________________
2. ___________________________
3. ___________________________

Presenter Notes:
_________________________________
_________________________________
_________________________________
```

---

Good luck! Remember: You built something amazing that helps millions of people. Be confident! 💪
