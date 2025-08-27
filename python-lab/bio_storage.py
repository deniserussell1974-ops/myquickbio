#!/usr/bin/env python3
"""
Bio Storage Prototype - Simulates backend API with JSON file database
This validates the logic before building real backend
"""

import json
import os
import random
import string
from datetime import datetime
from typing import Dict, Optional

class BioStorage:
    def __init__(self, db_file: str = "bios_database.json"):
        self.db_file = db_file
        self.bios = self._load_database()
    
    def _load_database(self) -> Dict:
        """Load existing bios from JSON file or create empty dict"""
        if os.path.exists(self.db_file):
            try:
                with open(self.db_file, 'r') as f:
                    return json.load(f)
            except (json.JSONDecodeError, IOError):
                print(f"Warning: Could not load {self.db_file}, starting fresh")
                return {}
        return {}
    
    def _save_database(self):
        """Save bios to JSON file"""
        try:
            with open(self.db_file, 'w') as f:
                json.dump(self.bios, f, indent=2, default=str)
            return True
        except IOError as e:
            print(f"Error saving database: {e}")
            return False
    
    def generate_id(self) -> str:
        """Generate unique ID similar to frontend"""
        chars = string.ascii_lowercase + string.digits
        return ''.join(random.choice(chars) for _ in range(13)) + ''.join(random.choice(chars) for _ in range(13))
    
    def save_bio(self, bio_text: str) -> Dict:
        """
        Save a bio and return the result
        Simulates: POST /api/bios
        """
        if not bio_text or len(bio_text) > 500:
            return {
                "success": False,
                "error": "Bio must be 1-500 characters"
            }
        
        bio_id = self.generate_id()
        
        # Store bio with metadata
        self.bios[bio_id] = {
            "id": bio_id,
            "bio": bio_text,
            "created_at": datetime.now().isoformat(),
            "scan_count": 0,
            "url": f"myquickbio.me/bio/{bio_id}"
        }
        
        # Save to "database"
        if self._save_database():
            print(f"✅ Bio saved with ID: {bio_id}")
            return {
                "success": True,
                "id": bio_id,
                "url": f"myquickbio.me/bio/{bio_id}"
            }
        else:
            return {
                "success": False,
                "error": "Failed to save bio"
            }
    
    def get_bio(self, bio_id: str) -> Optional[Dict]:
        """
        Retrieve a bio by ID
        Simulates: GET /api/bios/:id
        """
        if bio_id in self.bios:
            # Increment scan count
            self.bios[bio_id]["scan_count"] += 1
            self._save_database()
            
            print(f"✅ Bio retrieved: {bio_id}")
            return {
                "success": True,
                "data": self.bios[bio_id]
            }
        else:
            print(f"❌ Bio not found: {bio_id}")
            return {
                "success": False,
                "error": "Bio not found"
            }
    
    def list_all_bios(self) -> Dict:
        """
        List all bios (for admin dashboard)
        Simulates: GET /api/admin/bios
        """
        bio_list = []
        for bio_id, bio_data in self.bios.items():
            bio_list.append({
                "id": bio_id,
                "bio": bio_data["bio"][:50] + "..." if len(bio_data["bio"]) > 50 else bio_data["bio"],
                "created_at": bio_data["created_at"],
                "scan_count": bio_data["scan_count"],
                "url": bio_data["url"]
            })
        
        return {
            "success": True,
            "count": len(bio_list),
            "bios": bio_list
        }
    
    def delete_bio(self, bio_id: str) -> Dict:
        """
        Delete a bio (admin function)
        Simulates: DELETE /api/admin/bios/:id
        """
        if bio_id in self.bios:
            del self.bios[bio_id]
            self._save_database()
            print(f"✅ Bio deleted: {bio_id}")
            return {"success": True, "message": "Bio deleted"}
        else:
            print(f"❌ Bio not found: {bio_id}")
            return {"success": False, "error": "Bio not found"}


# Test the system
if __name__ == "__main__":
    print("=" * 60)
    print("BIO STORAGE PROTOTYPE - Testing Backend Logic")
    print("=" * 60)
    
    # Initialize storage
    storage = BioStorage()
    
    print("\n1️⃣  SARAH CREATES HER BIO (8:00 AM)")
    print("-" * 40)
    sarah_bio = "Hi! I'm Sarah, a graphic designer passionate about creating beautiful, functional designs. I love working with small businesses to bring their brand visions to life."
    result = storage.save_bio(sarah_bio)
    sarah_id = result.get("id")
    print(f"Result: {json.dumps(result, indent=2)}")
    
    print("\n2️⃣  BOB SCANS SARAH'S QR CODE (8:05 AM)")
    print("-" * 40)
    print(f"Bob's phone requests: /bio/{sarah_id}")
    bio_data = storage.get_bio(sarah_id)
    if bio_data["success"]:
        print(f"Bob sees: {bio_data['data']['bio'][:100]}...")
        print(f"Scan count: {bio_data['data']['scan_count']}")
    
    print("\n3️⃣  CREATE MORE TEST BIOS")
    print("-" * 40)
    test_bios = [
        "Hello! I'm Mike, a software developer specializing in web applications.",
        "Jane here! Yoga instructor and wellness coach. Find your inner peace!",
        "Tom's BBQ - Best ribs in town! Open weekends at the farmer's market."
    ]
    
    for bio in test_bios:
        result = storage.save_bio(bio)
        print(f"Created bio ID: {result.get('id')}")
    
    print("\n4️⃣  ADMIN VIEWS ALL BIOS")
    print("-" * 40)
    all_bios = storage.list_all_bios()
    print(f"Total bios: {all_bios['count']}")
    for bio in all_bios['bios']:
        print(f"  • {bio['id'][:8]}... | {bio['bio']} | Scans: {bio['scan_count']}")
    
    print("\n5️⃣  SIMULATE MULTIPLE SCANS")
    print("-" * 40)
    # Bob scans Sarah's QR again
    storage.get_bio(sarah_id)
    # Another person scans it
    storage.get_bio(sarah_id)
    
    bio_data = storage.get_bio(sarah_id)
    print(f"Sarah's bio now has {bio_data['data']['scan_count']} total scans")
    
    print("\n✨ Database file created: bios_database.json")
    print("This proves the logic works! Ready to build real backend.")