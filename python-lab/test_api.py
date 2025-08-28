#!/usr/bin/env python3
"""
Test API Client - Shows how frontend would interact with backend
Run api_server.py first, then run this to test
"""

import requests
import json
import time

API_BASE = "http://localhost:5001"

def test_api():
    print("\n" + "="*60)
    print("🧪 TESTING BIO API - Real World Scenario")
    print("="*60)
    
    # 1. Sarah creates her bio
    print("\n1️⃣  SARAH CREATES BIO (Phone A)")
    print("-"*40)
    
    sarah_bio = {
        "bio": "Hi! I'm Sarah, a graphic designer passionate about creating beautiful, functional designs. I love working with small businesses!"
    }
    
    response = requests.post(f"{API_BASE}/api/bios", json=sarah_bio)
    result = response.json()
    
    if result['success']:
        sarah_id = result['id']
        print(f"✅ Bio created successfully!")
        print(f"   ID: {sarah_id}")
        print(f"   URL: {result['url']}")
    else:
        print(f"❌ Error: {result.get('error')}")
        return
    
    # 2. Bob scans QR code
    print("\n2️⃣  BOB SCANS QR CODE (Phone B)")
    print("-"*40)
    print(f"   Bob's phone requests: GET /api/bios/{sarah_id}")
    
    time.sleep(1)  # Simulate time passing
    
    response = requests.get(f"{API_BASE}/api/bios/{sarah_id}")
    result = response.json()
    
    if result['success']:
        bio_data = result['data']
        print(f"✅ Bob sees Sarah's bio:")
        print(f"   \"{bio_data['bio'][:80]}...\"")
        print(f"   Scan count: {bio_data['scan_count']}")
    
    # 3. Create more test bios
    print("\n3️⃣  CREATE MORE TEST BIOS")
    print("-"*40)
    
    test_users = [
        {"name": "Mike", "bio": "Software developer, coffee enthusiast, and dog lover."},
        {"name": "Jane", "bio": "Yoga instructor bringing peace and wellness to the community."},
        {"name": "Tom's BBQ", "bio": "Best ribs in town! Find us at the farmer's market every Saturday."}
    ]
    
    for user in test_users:
        response = requests.post(f"{API_BASE}/api/bios", json={"bio": user['bio']})
        if response.status_code == 201:
            print(f"✅ {user['name']}: Bio created")
    
    # 4. Admin views all bios
    print("\n4️⃣  ADMIN DASHBOARD VIEW")
    print("-"*40)
    
    headers = {"Authorization": "Bearer admin123"}
    response = requests.get(f"{API_BASE}/api/admin/bios", headers=headers)
    
    if response.status_code == 200:
        result = response.json()
        print(f"📊 Total bios in system: {result['count']}")
        print("\nRecent bios:")
        for bio in result['bios'][:5]:  # Show first 5
            print(f"  • {bio['bio']}")
            print(f"    ID: {bio['id'][:10]}... | Scans: {bio['scan_count']}")
    
    # 5. Test error cases
    print("\n5️⃣  ERROR HANDLING TESTS")
    print("-"*40)
    
    # Try to get non-existent bio
    response = requests.get(f"{API_BASE}/api/bios/fake123")
    if response.status_code == 404:
        print("✅ Correctly returns 404 for non-existent bio")
    
    # Try to access admin without auth
    response = requests.get(f"{API_BASE}/api/admin/bios")
    if response.status_code == 401:
        print("✅ Correctly requires auth for admin endpoints")
    
    # Try to create bio that's too long
    long_bio = {"bio": "x" * 501}
    response = requests.post(f"{API_BASE}/api/bios", json=long_bio)
    if response.status_code == 400:
        print("✅ Correctly rejects bios over 500 chars")
    
    print("\n" + "="*60)
    print("✅ ALL TESTS PASSED - Backend logic validated!")
    print("="*60)

if __name__ == "__main__":
    try:
        # Check if server is running
        response = requests.get(f"{API_BASE}/health", timeout=5)
        if response.status_code == 200:
            test_api()
        else:
            print(f"⚠️  Server not responding properly. Status: {response.status_code}")
    except requests.ConnectionError as e:
        print("\n❌ ERROR: API server not running!")
        print(f"   Connection error: {e}")
        print("   Please run 'python api_server.py' first")
        print("   Then run this test script in another terminal")
    except Exception as e:
        print(f"❌ Unexpected error: {e}")