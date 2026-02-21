# FixMyScren Setup Guide

Complete setup instructions for the hackathon.

## Prerequisites

- Python 3.8+
- pip
- Google Chrome
- AWS Account (for Bedrock)
- Minimax API access (optional)
- Datadog account (optional)

## Step-by-Step Setup

### 1. Clone/Download Project

```bash
cd accessiweb
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env
```

### 3. Get Your Bedrock API Key

1. Go to AWS Console → Amazon Bedrock
2. Click "API Keys" in the left sidebar
3. Click "Create API key"
4. Choose "Long-term" and set expiration (e.g., 90 days)
5. Copy the API key (starts with `ABSK...`)

### 4. Configure API Keys

Edit `backend/.env`:

```env
# Required - Bedrock API Key
BEDROCK_API_KEY=ABSK...your_bedrock_api_key_here
AWS_REGION=us-east-1

# Optional - for enhanced voice features
MINIMAX_API_KEY=your_minimax_key_here

# Optional - for analytics
DATADOG_API_KEY=your_datadog_key_here
```

### 5. Start Backend Server

```bash
# From backend directory
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

Keep this terminal open!

### 6. Install Chrome Extension

1. Open Chrome browser
2. Navigate to: `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked" button
5. Navigate to and select the `extension` folder
6. Extension should now appear in your toolbar

### 7. Add Extension Icons (Optional)

For a complete look, add icons to `extension/icons/`:
- `icon16.png` (16x16)
- `icon48.png` (48x48)
- `icon128.png` (128x128)

Or use placeholder images for testing.

### 8. Test the Extension

1. Visit any website (try a news site with lots of text)
2. Click the FixMyScren icon in toolbar
3. Select a profile (e.g., "Dyslexia Friendly")
4. Enable features and see them apply in real-time

## Verification Checklist

- [ ] Backend running on localhost:8000
- [ ] Extension installed in Chrome
- [ ] Can open extension popup
- [ ] Can access options page
- [ ] Features toggle on/off
- [ ] API calls working (check browser console)

## Testing Features

### Color Transformation
1. Enable "Color Transformation"
2. Select color blindness type in options
3. Page colors should adjust

### Dyslexia Mode
1. Enable "Dyslexia Mode"
2. Font and spacing should change
3. Adjust sliders in options for fine-tuning

### Text Simplification
1. Enable "Text Simplification"
2. Click "Simplify Now" in popup
3. Complex text should become simpler

### Voice Features
1. Enable "Voice Features"
2. Select text on page
3. Press `Alt + R` to hear it read aloud

### Motor Assistance
1. Enable "Motor Assist"
2. Buttons and links should become larger
3. Focus indicators more visible

## Troubleshooting

### Backend Issues

**Error: Module not found**
```bash
pip install -r requirements.txt
```

**Error: Bedrock API authentication**
- Check `.env` file exists
- Verify BEDROCK_API_KEY is correct (starts with ABSK)
- Ensure API key hasn't expired
- Check AWS_REGION matches where you created the key

### Extension Issues

**Extension not loading**
- Check for errors in `chrome://extensions/`
- Ensure manifest.json is valid
- Try reloading the extension

**Features not working**
- Check browser console (F12) for errors
- Verify backend is running
- Check API endpoint in extension options

**CORS errors**
- Backend should have CORS enabled (already configured)
- Ensure backend is on localhost:8000

## API Documentation

Once backend is running, visit:
- Interactive docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

## Demo Tips

1. **Prepare test pages**: Have colorful websites, news articles, and forms ready
2. **Quick profiles**: Use profile selector for fast demos
3. **Show before/after**: Reload page to show original vs. transformed
4. **Keyboard shortcuts**: Demo voice features with Alt+R
5. **Settings export**: Show customization and export/import

## AWS Bedrock API Key Setup

### Creating Your API Key:

1. Go to AWS Console → Amazon Bedrock
2. Click "API Keys" in the left sidebar
3. Click "Create API key"
4. Choose key type:
   - **Long-term**: For hackathon (set 90 days expiration)
   - **Short-term**: Auto-expires in 12 hours
5. Copy the API key immediately (you can't retrieve it later)
6. Paste into `backend/.env`

### Enable Model Access (First Time Only):

1. In Bedrock console, click "Model access"
2. Click "Manage model access"
3. Check "Claude 3 Sonnet"
4. Click "Request model access"
5. Wait for approval (usually instant)

## Next Steps

- Customize settings for your preferences
- Test on various websites
- Prepare demo scenarios
- Consider adding custom icons
- Document any issues for presentation

## Support

For issues during setup:
1. Check browser console for errors
2. Check backend terminal for errors
3. Verify all dependencies installed
4. Ensure API keys are valid
