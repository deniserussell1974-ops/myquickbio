#!/usr/bin/env python3
"""
Simple API Server - Simulates the backend API endpoints
Run this to test with actual HTTP requests
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from bio_storage import BioStorage
import json

app = Flask(__name__)
CORS(app)  # Allow requests from frontend

# Initialize storage
storage = BioStorage()

@app.route('/api/bios', methods=['POST'])
def create_bio():
    """
    Create a new bio
    Body: { "bio": "text content" }
    """
    try:
        data = request.get_json()
        bio_text = data.get('bio', '')
        
        result = storage.save_bio(bio_text)
        
        if result['success']:
            return jsonify(result), 201
        else:
            return jsonify(result), 400
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/bios/<bio_id>', methods=['GET'])
def get_bio(bio_id):
    """
    Get a bio by ID
    """
    result = storage.get_bio(bio_id)
    
    if result['success']:
        return jsonify(result)
    else:
        return jsonify(result), 404

@app.route('/api/admin/bios', methods=['GET'])
def list_bios():
    """
    List all bios (admin endpoint)
    TODO: Add authentication in real version
    """
    # Simple password check for MVP
    auth = request.headers.get('Authorization')
    if auth != 'Bearer admin123':  # Super simple auth for testing
        return jsonify({"error": "Unauthorized"}), 401
    
    result = storage.list_all_bios()
    return jsonify(result)

@app.route('/api/admin/bios/<bio_id>', methods=['DELETE'])
def delete_bio(bio_id):
    """
    Delete a bio (admin endpoint)
    """
    # Simple password check for MVP
    auth = request.headers.get('Authorization')
    if auth != 'Bearer admin123':
        return jsonify({"error": "Unauthorized"}), 401
    
    result = storage.delete_bio(bio_id)
    
    if result['success']:
        return jsonify(result)
    else:
        return jsonify(result), 404

@app.route('/health', methods=['GET'])
def health_check():
    """
    Health check endpoint
    """
    return jsonify({"status": "healthy", "service": "bio-api"})

if __name__ == '__main__':
    print("\n" + "="*60)
    print("🚀 BIO API SERVER")
    print("="*60)
    print("\nEndpoints:")
    print("  POST   /api/bios           - Create bio")
    print("  GET    /api/bios/:id       - Get bio")
    print("  GET    /api/admin/bios     - List all (auth: Bearer admin123)")
    print("  DELETE /api/admin/bios/:id - Delete bio (auth: Bearer admin123)")
    print("  GET    /health             - Health check")
    print("\n" + "-"*60)
    print("Server running on: http://localhost:5000")
    print("Press Ctrl+C to stop")
    print("-"*60 + "\n")
    
    app.run(debug=True, port=5000)