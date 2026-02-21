## Debug Guide - Extension Not Working

### Quick Checklist

1. **Backend Running?**
   ```bash
   cd backend
   python main.py
   ```
   Should see: `Uvicorn running on http://0.0.0.0:8000`

2. **Backend Accessible?**
   Open: http://localhost:8000/api/health
   Should return: `{"status":"healthy",...}`

3. **Extension Loaded?**
   - Go to `chrome://extensions`
   - Find "FixMyScren"
   - Should show "Errors" button if there are issues
   - Click "Reload" to refresh

4. **Console Logs?**
   - Open page you want to test
   - Press F12 (open DevTools)
   - Go to Console tab
   - Should see: `FixMyScren content script loaded`

### Test the Extension

1. **Open test page:**
   - Open `test-page.html` in Chrome
   - Or visit any simple webpage

2. **Open extension popup:**
   - Click FixMyScren icon in toolbar
   - Enable "Text Simplification"
   - Click "Simplify Now"

3. **Check console:**
   ```
   FixMyScren: Smart text simplification starting...
   FixMyScren: Found X text elements to simplify
   Simplifying text: "..."
   Simplify response: {success: true, ...}
   ```

### Common Issues

#### Issue: "No network calls to backend"

**Check 1: Backend running?**
```bash
# Terminal 1
cd backend
python main.py

# Terminal 2
curl http://localhost:8000/api/health
```

**Check 2: Extension permissions?**
- Go to `chrome://extensions`
- Click "Details" on FixMyScren
- Scroll to "Site access"
- Should be "On all sites"

**Check 3: CORS?**
Backend should have:
```python
allow_origins=["*"]
```

#### Issue: "Read Page doesn't work"

**Check console for errors:**
```javascript
// Should see when clicking "Read Page":
FixMyScren: Received message: readPage
```

**If no message:**
- Extension not loaded properly
- Reload extension
- Refresh page

#### Issue: "Simplify Now doesn't work"

**Check:**
1. Console shows: `FixMyScren: Received message: simplifyNow`
2. Backend logs show: `POST /api/simplify-text`
3. Response is 200 OK

**If backend shows 500 error:**
- Check `.env` has `BEDROCK_API_KEY`
- Check API key is valid
- Check backend logs for error details

### Manual Test

**Test backend directly:**
```bash
curl -X POST http://localhost:8000/api/simplify-text \
  -H "Content-Type: application/json" \
  -d '{
    "text": "This is a complex sentence with difficult terminology.",
    "reading_level": 5,
    "simplification_level": "medium"
  }'
```

Should return:
```json
{
  "success": true,
  "result": {
    "simplified_text": "This is a hard sentence with big words.",
    ...
  }
}
```

### Debug Logs

**Enable verbose logging:**

1. **Extension (content.js):**
   - Already has `console.log` everywhere
   - Check browser console (F12)

2. **Backend (main.py):**
   - Already logs all requests
   - Check terminal running backend

3. **Background script:**
   - Go to `chrome://extensions`
   - Click "service worker" under FixMyScren
   - Opens DevTools for background script
   - Check for errors

### Network Tab

**Check actual HTTP requests:**

1. Open DevTools (F12)
2. Go to "Network" tab
3. Click "Simplify Now"
4. Should see:
   - Request to `localhost:8000/api/simplify-text`
   - Status: 200 OK
   - Response with simplified text

**If no requests:**
- Extension not sending messages
- Background script not forwarding
- Check background script console

### Step-by-Step Debug

1. **Verify backend:**
   ```bash
   curl http://localhost:8000/api/health
   ```

2. **Reload extension:**
   - `chrome://extensions` → Reload

3. **Refresh page:**
   - F5 or Cmd+R

4. **Open console:**
   - F12 → Console tab

5. **Click extension icon:**
   - Should open popup

6. **Enable feature:**
   - Check "Text Simplification"

7. **Click "Simplify Now":**
   - Watch console for logs

8. **Check backend terminal:**
   - Should see POST requests

### Still Not Working?

**Collect debug info:**

1. Backend logs (terminal output)
2. Browser console logs (F12)
3. Background script logs (chrome://extensions → service worker)
4. Network tab (F12 → Network)
5. Extension errors (chrome://extensions → Errors button)

**Common fixes:**
- Restart backend
- Reload extension
- Clear browser cache
- Try incognito mode
- Check firewall/antivirus
