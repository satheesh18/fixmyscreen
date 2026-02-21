# Quick Start - Get FixMyScren Working

## 1. Start Backend (Required!)

```bash
cd backend
python main.py
```

**Verify it's running:**
Open http://localhost:8000/api/health in browser

Should see: `{"status":"healthy",...}`

## 2. Load Extension

1. Open Chrome
2. Go to `chrome://extensions`
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked"
5. Select the `extension` folder
6. Extension should appear with ♿ icon

## 3. Test It

### Option A: Use Test Page

1. Open `test-page.html` in Chrome
2. Press F12 (open console)
3. Click FixMyScren icon (♿) in toolbar
4. Check "Text Simplification"
5. Click "Simplify Now" button
6. Watch the complex paragraphs get simplified!

### Option B: Use Any Webpage

1. Visit any webpage (Wikipedia, news site, etc.)
2. Press F12 (open console)
3. Click FixMyScren icon (♿)
4. Check "Text Simplification"
5. Click "Simplify Now"
6. Text gets simplified!

### Option C: Use Floating Mic Button

1. Visit any webpage
2. Look for floating 🎤 button (bottom-right)
3. Click it and speak: "Simplify this page"
4. AI processes and responds with voice!

## What Should Happen

### In Browser Console (F12):
```
FixMyScren content script loaded
FixMyScren: Initializing...
FixMyScren: Received message: simplifyNow
FixMyScren: Smart text simplification starting...
FixMyScren: Found 5 text elements to simplify
Simplifying text: "The implementation of..."
Simplify response: {success: true, ...}
Simplified 5 text blocks!
```

### In Backend Terminal:
```
INFO: POST /api/simplify-text HTTP/1.1 200 OK
INFO: POST /api/simplify-text HTTP/1.1 200 OK
...
```

### On The Page:
- Complex text becomes simpler
- Notification appears: "Simplified 5 text blocks!"
- Hover over text to see original

## Troubleshooting

### "No network calls"

**Check backend is running:**
```bash
curl http://localhost:8000/api/health
```

**Check extension console:**
- Go to `chrome://extensions`
- Click "service worker" under FixMyScren
- Look for errors

### "Nothing happens when I click Simplify Now"

**Check page console (F12):**
- Should see: `FixMyScren: Received message: simplifyNow`
- If not: Reload extension, refresh page

**Check you clicked the right button:**
- Open popup (click ♿ icon)
- Click "Simplify Now" button (not just the checkbox)

### "Backend not running"

```bash
cd backend
python main.py
```

If error about missing packages:
```bash
pip install -r requirements.txt
```

If error about BEDROCK_API_KEY:
- Create `backend/.env` file
- Add: `BEDROCK_API_KEY=your_key_here`

## Features to Try

1. **Text Simplification** - Makes text easier to read
2. **Color Transform** - Adjusts colors for color blindness
3. **Dyslexia Mode** - Special font and spacing
4. **Voice Features** - Read page aloud
5. **Motor Assist** - Bigger click targets

## Tips

- Enable ONE feature at a time to test
- Check console (F12) for debug logs
- Backend must be running for AI features
- Reload extension after code changes
- Use test-page.html for quick testing

## Still Not Working?

Follow `SIMPLE_TEST.md` for detailed step-by-step debugging.
