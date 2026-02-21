# Datadog Integration Setup

## What Gets Tracked

FixMyScren automatically sends traces to Datadog for:

- **Page transformations** (text simplification, color adjustments)
- **Feature usage** (which accessibility features are used most)
- **Performance metrics** (transformation times, content sizes)
- **Compression ratios** (how much text was simplified)

## Setup (Optional)

### 1. Get Datadog API Key

1. Go to https://app.datadoghq.com/
2. Sign up for free account (or use existing)
3. Navigate to: **Organization Settings** → **API Keys**
4. Create new API key or copy existing one

### 2. Add to .env

```bash
DATADOG_API_KEY=your_actual_api_key_here
DATADOG_USER_ID=your_name_or_team_id  # e.g., "john_doe" or "team_alpha"
```

The `DATADOG_USER_ID` lets you filter YOUR traces from others!

### 3. Restart Backend

```bash
cd backend
python main.py
```

## Filtering Your Traces in Datadog

### In Datadog Logs Explorer

**Filter by your user ID:**
```
service:accessiweb user_id:your_name_or_team_id
```

**Filter by feature + user:**
```
service:accessiweb user_id:your_name_or_team_id feature:text_simplify
```

**Filter by tag:**
```
user_id:your_name_or_team_id
```

### Example Queries

```
# All your traces
user_id:john_doe

# Your text simplifications
user_id:john_doe feature:text_simplify

# Your color transformations
user_id:john_doe feature:color_transform

# Your traces with high compression
user_id:john_doe @compression_ratio:<0.5

# Your traces from specific URL
user_id:john_doe @metadata.url:*example.com*
```

## What You'll See in Datadog

### Logs

All accessibility transformations appear in **Logs** with:
- **user_id** - YOUR unique identifier
- Feature type (color_transform, text_simplify, etc.)
- Original vs transformed content length
- Compression ratio
- Page URL and timestamp
- User metadata

### Example Log Entry

```json
{
  "service": "accessiweb",
  "user_id": "john_doe",
  "feature": "text_simplify",
  "original_length": 5000,
  "transformed_length": 2500,
  "compression_ratio": 0.5,
  "metadata": {
    "url": "https://example.com",
    "reading_level": 5,
    "simplification_level": "heavy"
  }
}
```

## Without Datadog

If you don't add the API key:
- ✅ Extension still works perfectly
- ✅ Traces logged to console with your user_id
- ❌ No cloud analytics/dashboards

It's completely optional!

## Privacy Note

Only transformation metadata is sent (content lengths, feature types, URLs, your user_id). No actual page content or user data is transmitted to Datadog.

