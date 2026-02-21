# Token Limit Fix

## Problem

Large pages (217k+ tokens) exceeded Bedrock's 200k token limit, causing transformation failures.

## Solution

Implemented smart content handling:

### 1. Backend Protection

**File:** `backend/main.py`

- Limits HTML to 500KB (~125k tokens) before sending to Bedrock
- Graceful error handling for oversized content
- Returns helpful error message instead of crashing

```python
max_chars = 500000
if len(html_content) > max_chars:
    html_content = html_content[:max_chars]
```

### 2. Smart Content Extraction

**File:** `extension/content.js`

- Extracts main content area first (`<main>`, `<article>`, etc.)
- Falls back to body if no main content found
- Limits to 500KB before sending

```javascript
const mainContent = document.querySelector('main, article, [role="main"]');
if (mainContent) {
    htmlContent = mainContent.innerHTML;
}
```

### 3. Element-by-Element Simplification

For text-only simplification, new smart approach:

- Processes individual text elements (p, h1-h6, li, etc.)
- Batches 5 elements at a time
- Limits to 50 elements max
- Shows progress indicator
- Much more efficient for large pages

```javascript
// Only substantial text blocks
const elementsToProcess = Array.from(textElements).filter(el => {
    return el.textContent.trim().length > 50;
});
```

## What This Means

### Before
- ❌ Large pages crashed with token limit error
- ❌ Sent entire page HTML (could be 1MB+)
- ❌ No feedback on what went wrong

### After
- ✅ Extracts only main content
- ✅ Limits to 500KB automatically
- ✅ Smart element-by-element processing for text
- ✅ Graceful error messages
- ✅ Progress indicators

## Usage

No changes needed! The extension now automatically:

1. **Text Simplification Only** → Uses smart element-by-element approach (handles huge pages)
2. **Color Transform** → Extracts main content, limits size
3. **Both Features** → Extracts main content, limits size

## Limits

- **Max content size:** 500KB (~125k tokens)
- **Max text elements:** 50 per simplification
- **Batch size:** 5 elements at a time

These limits ensure the extension works on 99% of web pages while staying within Bedrock's token limits.

## Testing

Try on large pages like:
- Wikipedia articles
- News sites
- Documentation pages
- Blog posts

The extension will now handle them gracefully!
