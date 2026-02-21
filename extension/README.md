# FixMyScren Chrome Extension

AI-powered web accessibility for everyone.

## Features

- **Color Transformation**: AI-powered color adjustments for color blindness and low vision
- **Dyslexia Mode**: Optimized fonts and spacing for easier reading
- **Text Simplification**: AI simplifies complex text to your reading level
- **Voice Features**: Text-to-speech and voice navigation
- **Motor Assistance**: Larger click targets and enhanced keyboard navigation

## Installation

### Development Mode

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `extension` folder
5. The extension should now appear in your toolbar

### Backend Setup

The extension requires a local backend server:

1. Navigate to the `backend` folder
2. Install dependencies: `pip install -r requirements.txt`
3. Create `.env` file with your API keys (see `.env.example`)
4. Run the server: `python main.py`
5. Server will run on `http://localhost:8000`

## Usage

### Quick Start

1. Click the FixMyScren icon in your toolbar
2. Select a quick profile or enable individual features
3. Features will apply automatically to the current page

### Profiles

- **Color Blind**: Optimized for various types of color blindness
- **Dyslexia Friendly**: Enhanced readability for dyslexic users
- **Low Vision**: High contrast and voice features
- **Cognitive Support**: Text simplification and voice assistance
- **Motor Assist**: Larger targets and keyboard navigation

### Keyboard Shortcuts

- `Alt + R`: Read selected text
- `Alt + A`: Read entire page

### Advanced Settings

Click "Advanced Settings" in the popup or right-click the extension icon and select "Options" for detailed customization.

## API Keys Required

- **AWS Bedrock**: For AI text processing and color transformation
- **Minimax**: For voice features (optional)
- **Datadog**: For analytics (optional)

## Privacy

All processing happens through your own API keys. No data is stored or shared with third parties.

## Support

For issues or feature requests, please contact the development team.
