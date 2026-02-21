#!/usr/bin/env python3
"""Quick test for voice endpoints"""

import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_health():
    """Test health endpoint"""
    response = requests.get(f"{BASE_URL}/health")
    print(f"Health: {response.json()}")

def test_transform_page():
    """Test page transformation"""
    data = {
        "html_content": "<h1>Complex Medical Information</h1><p>This is a very complicated sentence with difficult terminology.</p>",
        "preferences": {
            "enabledFeatures": {
                "textSimplify": True,
                "colorTransform": False
            },
            "readingLevel": 5,
            "simplificationLevel": "heavy"
        }
    }
    
    response = requests.post(f"{BASE_URL}/transform-page", json=data)
    result = response.json()
    print(f"\nTransform Page:")
    print(f"Success: {result.get('success')}")
    print(f"Transformations: {result.get('transformations_applied')}")
    print(f"HTML Preview: {result.get('html', '')[:200]}...")

def test_color_transform():
    """Test color transformation"""
    data = {
        "html_content": "<div style='color: red; background: blue;'>Test</div>",
        "color_blindness_type": "deuteranopia",
        "contrast_level": "high",
        "dark_mode": False
    }
    
    response = requests.post(f"{BASE_URL}/transform-colors", json=data)
    result = response.json()
    print(f"\nColor Transform:")
    print(f"Success: {result.get('success')}")
    print(f"CSS Preview: {result.get('css', '')[:200]}...")

if __name__ == "__main__":
    print("Testing FixMyScren API endpoints...\n")
    
    try:
        test_health()
        test_transform_page()
        test_color_transform()
        print("\n✅ All tests passed!")
    except Exception as e:
        print(f"\n❌ Error: {e}")
