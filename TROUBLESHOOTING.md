# Troubleshooting Guide

## Loading Spinner Stuck Forever

### Symptoms
- Loading indicator shows "Transforming page..." or "Simplifying..."
- Spinner circles forever
- Nothing happens

### Causes & Solutions

#### 1. Backend Not Running
**Check:** Is the backend server running?

```bash
cd backend
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Fix:** Start the backend server

#### 2. Backend Crashed
**Check:** Look at backend terminal for errors

Common errors:
- `BEDROCK_API_KEY not configured` → Add key to `.env`
- `Connection refused` → Backend not running
- `Token limit exceeded` → Page too large (should be fixed now)

**Fix:** Restart backend after fixing `.env`

#### 3. Extension Not Connected
**Check:** Browser console (F12) for errors

Look for:
- `Chrome runtime error`
- `Connection error`
- `Failed to fetch`

**Fix:** 
1. Reload extension in `chrome://extensions`
2. Refresh the page
3. Check backend is on `http://localhost:8000`

#### 4. CORS Issues
**Check:** Backend logs show requests arriving?

**Fix:** Backend already has CORS enabled, but verify:
```python
allow_origins=["*"]
```

#### 5. Request Timeout
**New:** Loading auto-hides after 30 seconds with error message

If you see "Request timed out":
- Backend is too slow
- Bedrock API is slow
- Network issues

**Fix:** Try again or simplify smaller sections

## Quick Fixes

### Force Stop Loading
1. Open browser console (F12)
2. Run: `document.getElementById('accessiweb-loading')?.remove()`

### Reset Extension
1. Go to `chrome://extensions`
2. Click "Reload" on FixMyScren
3. Refresh your page

### Check Backend Health
```bash
curl http://localhost:8000/api/health
```

Should return:
```json
{"status":"healthy","timestamp":"..."}
```

### View Backend Logs
Backend terminal shows all requests:
```
INFO: 127.0.0.1:51815 - "POST /api/transform-page HTTP/1.1" 200 OK
```

## Common Error Messages

### "Connection error. Is the backend running?"
- Backend not started
- Wrong port (should be 8000)
- Firewall blocking

### "Page too large to transform"
- Page exceeds 500KB limit
- Use text simplification only (processes elements individually)

### "Transformation failed. Please try again."
- Bedrock API error
- Invalid API key
- Network timeout

### "No text to simplify on this page"
- Page has no substantial text blocks
- All text already simplified
- Page is mostly images/videos

## Debug Mode

### Enable Verbose Logging

**Extension:**
1. Open browser console (F12)
2. Look for `FixMyScren:` prefixed logs

**Backend:**
All requests logged automatically:
```
TRACE [your_user_id]: {...}
ERROR in transform_page: ...
```

## Still Stuck?

1. Check all `.env` variables are set
2. Restart backend
3. Reload extension
4. Clear browser cache
5. Try on a simple page first (like example.com)

## Prevention

The extension now has:
- ✅ 30-second timeout (auto-hides loading)
- ✅ Better error messages
- ✅ Chrome runtime error detection
- ✅ Try-catch on all async operations
- ✅ Loading indicator cleanup on errors

So infinite spinners should be rare now!
