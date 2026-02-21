# Voice Assistant Setup

## Quick Start

The extension now has a floating microphone button for voice input/output!

## Features

1. **Floating Mic Button** - Bottom-right corner of every page
2. **Voice Input** - Click mic, speak your request, click again to stop
3. **AI Processing** - Bedrock processes your request with page context
4. **Voice Output** - Response is spoken back to you

## Setup Minimax (Optional but Recommended)

For high-quality voice, add to `backend/.env`:

```bash
MINIMAX_API_KEY=your_key_here
MINIMAX_GROUP_ID=your_group_id_here
```

Get credentials from: https://www.minimaxi.com/

## Fallback

Without Minimax credentials, the extension uses browser's built-in text-to-speech (still works, just lower quality).

## Usage

1. Click the 🎤 button
2. Speak your request (e.g., "Read this page to me" or "Simplify this text")
3. Click ⏹️ to stop recording
4. AI processes and responds with voice

## Permissions

The extension needs microphone access - you'll be prompted on first use.

## What's Fixed

✅ Simplification now processes ENTIRE page (not just first 5000 chars)
✅ Color transformation applies to ALL elements properly
✅ Voice assistant with floating mic button
✅ Loading indicators and notifications
✅ Better error handling
