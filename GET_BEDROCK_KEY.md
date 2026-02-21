# How to Get Your Bedrock API Key

Super simple! Just follow these steps:

## Step 1: Go to AWS Bedrock Console

1. Log into AWS Console
2. Search for "Bedrock" in the search bar
3. Click on "Amazon Bedrock"

## Step 2: Enable Model Access (First Time Only)

If this is your first time using Bedrock:

1. Click "Model access" in the left sidebar
2. Click "Manage model access" button
3. Find "Claude 3 Sonnet" and check the box
4. Click "Request model access"
5. Wait a few seconds for approval (usually instant)

## Step 3: Create API Key

1. Click "API Keys" in the left sidebar
2. Click "Create API key" button
3. Configure your key:
   - **Name**: Give it a name (e.g., "FixMyScren Hackathon")
   - **Type**: Choose "Long-term"
   - **Expiration**: Set to 90 days (or longer)
4. Click "Create"

## Step 4: Copy Your API Key

⚠️ **IMPORTANT**: Copy the API key immediately! You won't be able to see it again.

The key will look like:
```
ABSKQmVkcm9ja0FQSUtleS...long_string_of_characters...
```

## Step 5: Add to Your .env File

1. Open `backend/.env` in your project
2. Paste your key:

```env
BEDROCK_API_KEY=ABSKQmVkcm9ja0FQSUtleS...your_actual_key_here
AWS_REGION=us-east-1
```

3. Save the file

## Step 6: Test It!

```bash
cd backend
python main.py
```

If you see "Uvicorn running on http://0.0.0.0:8000" - you're good to go! 🎉

## Troubleshooting

### "Model access denied"
- Go back to Step 2 and enable Claude 3 Sonnet model access

### "Invalid API key"
- Make sure you copied the entire key (they're long!)
- Check for extra spaces or line breaks
- Verify the key hasn't expired

### "Region not supported"
- Try changing AWS_REGION to:
  - `us-east-1` (US East - N. Virginia)
  - `us-west-2` (US West - Oregon)
  - `eu-west-1` (Europe - Ireland)

## Key Types Explained

### Long-term API Key (Recommended for Hackathon)
- ✅ Lasts 1-365 days (you choose)
- ✅ Simple to use
- ✅ Perfect for development
- Pattern: `ABSKQmVkcm9ja0FQSUtleS...`

### Short-term API Key
- Expires in 12 hours
- Good for production with rotation
- Pattern: `bedrock-api-key-YmVkcm9jay...`

For hackathon, use **Long-term** with 90 days expiration.

## That's It!

You now have everything you need. Your `.env` file should look like:

```env
BEDROCK_API_KEY=ABSKQmVkcm9ja0FQSUtleS1234567890abcdefghijklmnop
AWS_REGION=us-east-1
```

Start your backend and you're ready to demo! 🚀

---

**Need help?** Check the AWS Bedrock documentation or ask your team!
