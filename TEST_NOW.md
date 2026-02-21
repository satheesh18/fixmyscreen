# Test RIGHT NOW

## 1. Make sure backend is running

```bash
cd backend
python main.py
```

Leave this terminal open.

## 2. Test backend directly

Open new terminal:

```bash
curl -X POST http://localhost:8000/api/simplify-text \
  -H "Content-Type: application/json" \
  -d '{"text":"This is a very complex sentence with difficult terminology.","reading_level":5,"simplification_level":"medium"}'
```

You should see JSON response with simplified text. If this doesn't work, backend is the problem.

## 3. Load TEST extension

1. Go to `chrome://extensions`
2. Remove the old FixMyScren if loaded
3. Click "Load unpacked"
4. Select the `extension` folder
5. **IMPORTANT**: Rename `test-manifest.json` to `manifest.json` first OR just use the test version

## 4. Open ANY webpage

1. Open google.com or any page
2. Press F12 (DevTools)
3. Go to Console tab
4. You should see within 2 seconds:
   ```
   TEST: Content script loaded
   TEST: Auto-testing...
   TEST: Auto-test response: {success: true, ...}
   ```

## 5. Check background console

1. Go to `chrome://extensions`
2. Find "FixMyScren TEST"
3. Click "service worker" (blue link)
4. New DevTools window opens
5. You should see:
   ```
   Received message: simplifyText
   handleTextSimplify called with data: {...}
   Fetching: http://localhost:8000/api/simplify-text
   Simplify response status: 200
   ```

## 6. Check backend terminal

You should see:
```
INFO: POST /api/simplify-text HTTP/1.1 200 OK
```

## If This Works

The backend and extension communication is fine. The problem is in the main content.js logic.

## If This Doesn't Work

Tell me EXACTLY what you see in:
1. Backend terminal
2. Page console
3. Background console

And I'll fix the actual problem instead of guessing.
