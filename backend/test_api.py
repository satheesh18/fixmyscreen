#!/usr/bin/env python3
"""
Quick test script for FixMyScren API
Run this to verify your backend is working correctly
"""

import requests
import json

API_BASE = "http://localhost:8000/api"

def test_health():
    """Test health endpoint"""
    print("Testing health endpoint...")
    try:
        response = requests.get(f"{API_BASE}/health")
        print(f"✓ Health check: {response.json()}")
        return True
    except Exception as e:
        print(f"✗ Health check failed: {e}")
        return False

def test_color_transform():
    """Test color transformation"""
    print("\nTesting color transformation...")
    try:
        data = {
            "html_content": "<div style='color: red;'>Test content</div>",
            "color_blindness_type": "deuteranopia",
            "contrast_level": "high",
            "dark_mode": False
        }
        response = requests.post(f"{API_BASE}/transform-colors", json=data)
        result = response.json()
        print(f"✓ Color transform: {result.get('success', False)}")
        return result.get('success', False)
    except Exception as e:
        print(f"✗ Color transform failed: {e}")
        return False

def test_text_simplify():
    """Test text simplification"""
    print("\nTesting text simplification...")
    try:
        data = {
            "text": "The implementation of sophisticated algorithms requires comprehensive understanding of computational complexity theory.",
            "reading_level": 8,
            "simplification_level": "medium"
        }
        response = requests.post(f"{API_BASE}/simplify-text", json=data)
        result = response.json()
        print(f"✓ Text simplify: {result.get('success', False)}")
        if result.get('success'):
            print(f"  Original: {data['text'][:50]}...")
            simplified = result.get('result', {}).get('simplified_text', '')
            print(f"  Simplified: {simplified[:50]}...")
        return result.get('success', False)
    except Exception as e:
        print(f"✗ Text simplify failed: {e}")
        return False

def test_tts():
    """Test text-to-speech"""
    print("\nTesting text-to-speech...")
    try:
        data = {
            "text": "Hello, this is a test of the text to speech system.",
            "speed": 1.0
        }
        response = requests.post(f"{API_BASE}/text-to-speech", json=data)
        result = response.json()
        print(f"✓ TTS: {result.get('success', False)}")
        return result.get('success', False)
    except Exception as e:
        print(f"✗ TTS failed: {e}")
        return False

def test_trace():
    """Test Datadog tracing"""
    print("\nTesting trace endpoint...")
    try:
        data = {
            "feature": "test_feature",
            "original_content": "original",
            "transformed_content": "transformed",
            "metadata": {"test": True}
        }
        response = requests.post(f"{API_BASE}/trace", json=data)
        result = response.json()
        print(f"✓ Trace: {result.get('success', False)}")
        return result.get('success', False)
    except Exception as e:
        print(f"✗ Trace failed: {e}")
        return False

def main():
    print("=" * 50)
    print("FixMyScren API Test Suite")
    print("=" * 50)
    
    tests = [
        test_health,
        test_color_transform,
        test_text_simplify,
        test_tts,
        test_trace
    ]
    
    results = []
    for test in tests:
        results.append(test())
    
    print("\n" + "=" * 50)
    print(f"Results: {sum(results)}/{len(results)} tests passed")
    print("=" * 50)
    
    if all(results):
        print("✓ All tests passed! Backend is ready.")
    else:
        print("✗ Some tests failed. Check your configuration.")
        print("\nTroubleshooting:")
        print("1. Ensure backend is running (python main.py)")
        print("2. Check .env file has correct API keys")
        print("3. Verify AWS Bedrock access is enabled")

if __name__ == "__main__":
    main()
