# FixMyScren Demo Guide

Quick guide for presenting FixMyScren at the hackathon.

## Demo Flow (5-7 minutes)

### 1. Introduction (30 seconds)
"FixMyScren is an AI-powered Chrome extension that makes the web accessible for everyone - from people with color blindness and dyslexia to those with cognitive or motor impairments."

### 2. Show the Problem (1 minute)
- Open a colorful, text-heavy website (e.g., news site)
- Point out accessibility issues:
  - Small text
  - Poor color contrast
  - Complex language
  - Small click targets

### 3. Install & Activate (30 seconds)
- Click FixMyScren icon in toolbar
- Show the clean, simple popup interface
- Select "Dyslexia Friendly" profile

### 4. Feature Demos (3-4 minutes)

#### A. Dyslexia Mode (45 seconds)
- Show font change to OpenDyslexic
- Demonstrate spacing adjustments
- Open options to show customization sliders

#### B. Color Transformation (45 seconds)
- Switch to "Color Blind" profile
- Show color adjustments in real-time
- Explain AI analyzes page context
- Toggle dark mode

#### C. Text Simplification (1 minute)
- Enable "Text Simplification"
- Click "Simplify Now"
- Show before/after of complex paragraph
- Explain AI-powered grade-level adjustment

#### D. Voice Features (45 seconds)
- Select some text
- Press Alt+R to hear it read
- Show speed adjustment
- Mention hands-free navigation

#### E. Motor Assistance (30 seconds)
- Enable "Motor Assist"
- Show enlarged buttons and links
- Demonstrate enhanced focus indicators

### 5. Technology Highlight (1 minute)
"Behind the scenes, we're using:"
- **AWS Bedrock** with Claude 3 Sonnet for intelligent content transformation
- **Minimax Voice AI** for natural text-to-speech
- **Datadog** for tracking accessibility improvements
- Show quick API docs at localhost:8000/docs

### 6. Customization (30 seconds)
- Open advanced settings
- Show granular controls
- Demonstrate export/import settings
- Mention per-site preferences

### 7. Impact & Future (30 seconds)
"FixMyScren helps millions of users with:"
- Color blindness (8% of men, 0.5% of women)
- Dyslexia (10-15% of population)
- Low vision, cognitive challenges, motor impairments

"Future plans: TestSprite integration, advanced analytics, community profiles"

## Demo Tips

### Preparation
1. Have backend running before demo
2. Test all features 5 minutes before
3. Have 2-3 test websites ready
4. Clear browser console
5. Zoom browser to 125% for visibility

### Best Websites for Demo
- **News sites**: CNN, BBC (complex text, colors)
- **E-commerce**: Amazon (buttons, forms)
- **Documentation**: MDN, Wikipedia (technical text)

### Talking Points

**Color Transformation:**
- "AI doesn't just swap colors - it understands context"
- "Preserves meaning while improving accessibility"

**Text Simplification:**
- "Adjustable from grade 3 to 12"
- "Helps non-native speakers, cognitive challenges"

**Voice Features:**
- "Hands-free browsing for motor impairments"
- "Helps with reading fatigue"

**Motor Assistance:**
- "44px minimum touch target (WCAG standard)"
- "Reduces precision requirements"

### Handle Questions

**Q: How does it compare to built-in accessibility?**
A: "We go beyond - AI understands content, not just CSS. Plus, we combine multiple features intelligently."

**Q: Privacy concerns?**
A: "All processing through your own API keys. No data stored or shared."

**Q: Performance impact?**
A: "Minimal - transformations are cached, API calls are async."

**Q: Can it work offline?**
A: "Currently needs API access. Future: local models for basic features."

## Quick Recovery

### If something breaks:
1. **Backend down**: "Let me show the architecture instead" → Show code
2. **Feature not working**: Switch to different feature
3. **Slow API**: "While that loads, let me show..." → Show settings

### Backup Demo
If live demo fails completely:
1. Show code architecture
2. Walk through API endpoints
3. Show settings interface
4. Discuss technical decisions

## Presentation Slides (Optional)

### Slide 1: Title
- FixMyScren
- AI-Powered Web Accessibility
- Team names

### Slide 2: Problem
- 1 billion people with disabilities worldwide
- Web accessibility is hard
- Existing tools are limited

### Slide 3: Solution
- AI-powered transformations
- Multiple accessibility features
- Easy to use, highly customizable

### Slide 4: Technology
- AWS Bedrock (Claude 3 Sonnet)
- Minimax Voice AI
- Datadog Analytics
- Chrome Extension + FastAPI

### Slide 5: Features
- Color transformation
- Dyslexia mode
- Text simplification
- Voice features
- Motor assistance

### Slide 6: Demo
- [Live demo]

### Slide 7: Impact
- Target users
- Statistics
- Real-world applications

### Slide 8: Future
- TestSprite integration
- Community profiles
- Mobile support
- Local AI models

## Time Management

- 7 min presentation = 2 min intro + 4 min demo + 1 min conclusion
- 5 min presentation = 1 min intro + 3 min demo + 1 min conclusion
- 3 min presentation = 30s intro + 2 min demo + 30s conclusion

## Post-Demo

Have ready:
- GitHub repo link
- API documentation
- Setup instructions
- Contact information

Good luck! 🚀
