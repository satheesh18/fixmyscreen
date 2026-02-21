# Simple Test - Step by Step

## Setup

1. **Start Backend**
   ```bash
   cd backend
   python main.py
   ```
   
   Should see:
   ```
   INFO:     Uvicorn running on http://0.0.0.0:8000
   ```

2. **Test Backend**
   Open in browser: http://localhost:8000/api/health
   
   Should see:
   ```json
   {"status":"healthy","timestamp":"..."}
   ```

3. **Reload Extension**
   - Go to `chrome://extensions`
   - Find "FixMyScren"
   - Click "Reload" button
   - Make sure it's enabled (toggle is blue)

## Test 1: Open Test Page

1. Open `test-page.html` in Chrome
2. Press F12 to open DevTools
3. Go to Console tab
4. Should see:
   ```
   FixMyScren content script loaded
   FixMyScren: Initializing...
   FixMyScren: Current settings: Object
   ```

## Test 2: Click Extension Icon

1. Click the FixMyScren icon in toolbar (top-right)
2. Popup should open
3. Check "Text Simplification" checkbox
4. Console should show:
   ```
   FixMyScren: Settings changed
   FixMyScren: applyAccessibilityFeatures called
   ```

## Test 3: Click "Simplify Now"

1. In the popup, click "Simplify Now" button
2. **Check Page Console** (F12 on the page):
   ```
   FixMyScren: Received message: simplifyNow
   FixMyScren: Smart text simplification starting...
   FixMyScren: Found X text elements to simplify
   Simplifying text: "The implementation of..."
   ```

3. **Check Background Script Console**:
   - Go to `chrome://extensions`
   - Under FixMyScren, click "service worker" (blue link)
   - New DevTools window opens
   - Should see:
   ```
   Received message: simplifyText
   handleTextSimplify called with data: {...}
   Fetching: http://localhost:8000/api/simplify-text
   Simplify response status: 200
   Simplify result: {success: true, ...}
   ```

4. **Check Backend Terminal**:
   ```
   INFO: POST /api/simplify-text HTTP/1.1 200 OK
   ```

5. **Check Page**:
   - Text should be simplified
   - Paragraphs should be shorter/simpler

## If Nothing Happens

### Check 1: Is content script loaded?
**Page Console (F12):**
- Should see: `FixMyScren content script loaded`
- If not: Reload extension, refresh page

### Check 2: Is message being sent?
**Page Console:**
- Click "Simplify Now"
- Should see: `FixMyScren: Received message: simplifyNow`
- If not: Content script not receiving messages

### Check 3: Is background script receiving?
**Background Console (chrome://extensions → service worker):**
- Should see: `Received message: simplifyText`
- If not: Content script not sending to background

### Check 4: Is fetch happening?
**Background Console:**
- Should see: `Fetching: http://localhost:8000/api/simplify-text`
- If not: Background script not calling fetch

### Check 5: Is backend responding?
**Backend Terminal:**
- Should see: `POST /api/simplify-text`
- If not: Network issue or backend not running

## Quick Debug Commands

**Test backend directly:**
```bash
curl -X POST http://localhost:8000/api/simplify-text \
  -H "Content-Type: application/json" \
  -d '{"text":"This is complex text","reading_level":5,"simplification_level":"medium"}'
```

**Check if backend is accessible:**
```bash
curl http://localhost:8000/api/health
```

**Reload everything:**
1. Stop backend (Ctrl+C)
2. Start backend: `python main.py`
3. Go to `chrome://extensions`
4. Click "Reload" on FixMyScren
5. Refresh test page (F5)
6. Try again

## Expected Flow

```
User clicks "Simplify Now"
    ↓
Popup sends message to content script
    ↓
Content script receives: simplifyNow
    ↓
Content script calls simplifyPageTextSmart()
    ↓
For each text element:
    Content script sends: simplifyText → Background
    ↓
Background receives: simplifyText
    ↓
Background calls: fetch(localhost:8000/api/simplify-text)
    ↓
Backend receives POST request
    ↓
Backend calls Bedrock API
    ↓
Backend returns simplified text
    ↓
Background returns to content script
    ↓
Content script updates page text
```

## Where to Look for Errors

1. **Page Console (F12)** - Content script errors
2. **Background Console (chrome://extensions → service worker)** - Background script errors
3. **Backend Terminal** - API errors
4. **Network Tab (F12 → Network)** - HTTP requests

## Still Not Working?

Share these logs:
1. Page console output
2. Background console output
3. Backend terminal output
4. Any error messages
