#!/usr/bin/env python3
"""Quick test to verify Bedrock API is working"""

import os
from dotenv import load_dotenv
import httpx
import json

# Load environment variables
load_dotenv()

BEDROCK_API_KEY = os.getenv('BEDROCK_API_KEY')
BEDROCK_REGION = os.getenv('AWS_REGION', 'us-east-1')
BEDROCK_MODEL = os.getenv('BEDROCK_MODEL', 'anthropic.claude-3-sonnet-20240229-v1:0')

def test_bedrock():
    """Test direct Bedrock API call"""
    print("Testing Bedrock API...")
    print(f"Region: {BEDROCK_REGION}")
    print(f"Model: {BEDROCK_MODEL}")
    print(f"API Key: {BEDROCK_API_KEY[:20]}..." if BEDROCK_API_KEY else "API Key: NOT SET")
    print()
    
    if not BEDROCK_API_KEY:
        print("❌ ERROR: BEDROCK_API_KEY not set in .env file")
        return False
    
    url = f"https://bedrock-runtime.{BEDROCK_REGION}.amazonaws.com/model/{BEDROCK_MODEL}/invoke"
    
    headers = {
        "Authorization": f"Bearer {BEDROCK_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "anthropic_version": "bedrock-2023-05-31",
        "max_tokens": 100,
        "messages": [
            {"role": "user", "content": "Say 'Hello from Bedrock!' in one sentence."}
        ]
    }
    
    try:
        print("Sending request to Bedrock...")
        with httpx.Client(timeout=30.0) as client:
            response = client.post(url, headers=headers, json=payload)
        
        if response.status_code == 200:
            result = response.json()
            text = result['content'][0]['text']
            print(f"✅ SUCCESS! Bedrock responded:")
            print(f"   {text}")
            print()
            return True
        else:
            print(f"❌ ERROR: Status {response.status_code}")
            print(f"   {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("FixMyScren - Bedrock API Quick Test")
    print("=" * 60)
    print()
    
    success = test_bedrock()
    
    print()
    print("=" * 60)
    if success:
        print("✅ All good! Your Bedrock API is working.")
        print("   You can now start the backend: python main.py")
    else:
        print("❌ Test failed. Check your:")
        print("   1. BEDROCK_API_KEY in .env file")
        print("   2. AWS_REGION is correct")
        print("   3. Model access is enabled in AWS Console")
    print("=" * 60)
