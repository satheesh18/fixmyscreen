# FixMyScren Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        User's Browser                        │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              Chrome Extension                           │ │
│  │                                                         │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │  Popup   │  │ Options  │  │ Content  │            │ │
│  │  │   UI     │  │   Page   │  │  Script  │            │ │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘            │ │
│  │       │             │              │                   │ │
│  │       └─────────────┴──────────────┘                   │ │
│  │                     │                                   │ │
│  │              ┌──────▼──────┐                           │ │
│  │              │ Background  │                           │ │
│  │              │   Worker    │                           │ │
│  │              └──────┬──────┘                           │ │
│  └─────────────────────┼──────────────────────────────────┘ │
└────────────────────────┼────────────────────────────────────┘
                         │
                         │ HTTP/REST
                         │
                    ┌────▼─────┐
                    │ FastAPI  │
                    │ Backend  │
                    │ :8000    │
                    └────┬─────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
   ┌────▼─────┐    ┌────▼─────┐    ┌────▼─────┐
   │   AWS    │    │ Minimax  │    │ Datadog  │
   │ Bedrock  │    │  Voice   │    │ Tracing  │
   │ Claude 3 │    │   API    │    │   API    │
   └──────────┘    └──────────┘    └──────────┘
```

## Component Details

### Chrome Extension Layer

#### 1. Popup UI (`popup.html/js/css`)
- Quick access interface
- Profile selector
- Feature toggles
- Quick action buttons

**Flow:**
```
User clicks icon → Popup opens → User selects profile
→ Settings saved → Content script notified → Page transforms
```

#### 2. Options Page (`options.html/js/css`)
- Detailed settings
- Granular controls
- Import/export
- Advanced configuration

**Flow:**
```
User opens options → Adjusts settings → Saves
→ Chrome storage updated → All tabs notified
```

#### 3. Content Script (`content.js`)
- Runs on every webpage
- Applies transformations
- Monitors page changes
- Handles keyboard shortcuts

**Responsibilities:**
- DOM manipulation
- CSS injection
- Event listening
- Real-time updates

#### 4. Background Worker (`background.js`)
- Service worker (Manifest V3)
- API communication
- Settings management
- Message routing

**Responsibilities:**
- HTTP requests to backend
- Chrome storage management
- Message passing
- State management

### Backend Layer

#### FastAPI Server (`main.py`)

**Endpoints:**

```python
GET  /                      # API info
GET  /api/health           # Health check
POST /api/transform-colors # Color transformation
POST /api/simplify-text    # Text simplification
POST /api/text-to-speech   # Voice synthesis
POST /api/trace            # Analytics
POST /api/analyze-page     # Page analysis
```

**Request Flow:**
```
Extension → Background Worker → FastAPI → AI Service
                                        ↓
Extension ← Background Worker ← FastAPI ← AI Response
```

### AI/ML Services

#### AWS Bedrock (Claude 3 Sonnet)

**Use Cases:**
1. **Color Transformation**
   - Analyzes HTML structure
   - Understands color context
   - Generates CSS rules
   - Preserves visual meaning

2. **Text Simplification**
   - Analyzes complexity
   - Adjusts reading level
   - Maintains key information
   - Generates bullet points

3. **Page Analysis**
   - Identifies accessibility issues
   - Suggests improvements
   - Prioritizes fixes

**API Call:**
```python
bedrock_runtime.invoke_model(
    modelId='anthropic.claude-3-sonnet-20240229-v1:0',
    body=json.dumps({
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 2000
    })
)
```

#### Minimax Voice API

**Use Cases:**
- Natural text-to-speech
- Voice navigation
- Hands-free browsing

**Fallback:** Chrome TTS API

#### Datadog Tracing

**Tracked Metrics:**
- Feature usage
- Transformation success rate
- API response times
- User interactions
- Before/after comparisons

## Data Flow

### Color Transformation Flow

```
1. User enables color transform
   ↓
2. Content script extracts HTML
   ↓
3. Background worker sends to API
   ↓
4. FastAPI calls Bedrock
   ↓
5. Claude analyzes and generates CSS
   ↓
6. Response sent back to extension
   ↓
7. Content script injects CSS
   ↓
8. Page colors transform
   ↓
9. Trace sent to Datadog
```

### Text Simplification Flow

```
1. User clicks "Simplify Now"
   ↓
2. Content script finds text elements
   ↓
3. For each element:
   a. Send text to API
   b. FastAPI calls Bedrock
   c. Claude simplifies text
   d. Response returned
   e. DOM updated
   ↓
4. All text simplified
   ↓
5. Trace sent to Datadog
```

### Voice Feature Flow

```
1. User selects text + presses Alt+R
   ↓
2. Content script captures text
   ↓
3. Background worker calls TTS API
   ↓
4. Audio generated (Minimax or Chrome TTS)
   ↓
5. Audio played in browser
   ↓
6. Trace sent to Datadog
```

## Storage Architecture

### Chrome Storage (Sync)

```javascript
{
  settings: {
    profile: "custom",
    colorBlindnessType: "deuteranopia",
    contrastLevel: "high",
    darkMode: false,
    dyslexiaMode: true,
    // ... more settings
    enabledFeatures: {
      colorTransform: true,
      dyslexia: true,
      textSimplify: false,
      voice: true,
      motorAssist: false
    }
  }
}
```

**Benefits:**
- Syncs across devices
- Persistent storage
- Fast access
- Automatic backup

## Security Architecture

### API Key Management

```
User's API Keys
    ↓
Backend .env file (not in git)
    ↓
Environment variables
    ↓
FastAPI app
    ↓
AWS/Minimax/Datadog APIs
```

**Security Measures:**
- Keys never in extension code
- Backend on localhost (hackathon)
- CORS configured for extension
- No data persistence
- No third-party sharing

## Performance Optimizations

### 1. Async Operations
```javascript
// All API calls are async
chrome.runtime.sendMessage({...}, (response) => {
  // Non-blocking
});
```

### 2. Caching
- Original styles cached
- Transformations cached
- Settings cached in memory

### 3. Rate Limiting
```javascript
// Delay between API calls
await new Promise(resolve => setTimeout(resolve, 100));
```

### 4. Selective Processing
- Only process visible elements
- Skip already-processed elements
- Batch similar operations

## Scalability Considerations

### Current (Hackathon)
- Single user
- Localhost backend
- No database
- In-memory state

### Production Ready
- Multi-user support
- Cloud deployment (AWS Lambda)
- Database for user preferences
- CDN for static assets
- Rate limiting
- Authentication
- Monitoring dashboard

## Error Handling

### Extension Layer
```javascript
try {
  // API call
} catch (error) {
  console.error('Feature failed:', error);
  // Graceful degradation
  // Show user-friendly message
}
```

### Backend Layer
```python
try:
    # AI processing
except Exception as e:
    raise HTTPException(status_code=500, detail=str(e))
```

### Fallback Strategies
1. **AI fails** → Use basic CSS transformations
2. **API timeout** → Cache previous results
3. **Network error** → Show offline message
4. **Invalid response** → Parse with regex fallback

## Technology Choices

### Why Chrome Extension?
- Wide browser support
- Easy distribution
- Powerful APIs
- Good documentation

### Why FastAPI?
- Fast development
- Async support
- Auto documentation
- Type safety

### Why Bedrock?
- State-of-art AI (Claude 3)
- Reliable infrastructure
- Pay-per-use pricing
- Easy integration

### Why Vanilla JS?
- No build step
- Fast loading
- Simple debugging
- Easy to understand

## Deployment Architecture (Future)

```
┌─────────────┐
│   Users     │
└──────┬──────┘
       │
┌──────▼──────────────────────────┐
│   Chrome Web Store              │
│   (Extension Distribution)      │
└──────┬──────────────────────────┘
       │
┌──────▼──────────────────────────┐
│   AWS Infrastructure            │
│                                 │
│  ┌─────────────────────────┐   │
│  │  API Gateway            │   │
│  └───────┬─────────────────┘   │
│          │                      │
│  ┌───────▼─────────────────┐   │
│  │  Lambda Functions       │   │
│  │  (FastAPI)              │   │
│  └───────┬─────────────────┘   │
│          │                      │
│  ┌───────▼─────────────────┐   │
│  │  Bedrock                │   │
│  └─────────────────────────┘   │
│                                 │
│  ┌─────────────────────────┐   │
│  │  DynamoDB               │   │
│  │  (User Preferences)     │   │
│  └─────────────────────────┘   │
└─────────────────────────────────┘
```

## Monitoring & Analytics

### Datadog Dashboard (Planned)

**Metrics:**
- Feature usage by type
- API response times
- Error rates
- User engagement
- Transformation success rates
- Browser/OS distribution

**Traces:**
- Request → Response flow
- AI processing time
- Cache hit/miss rates
- User journey tracking

---

**This architecture is designed for rapid development, easy debugging, and future scalability.**
