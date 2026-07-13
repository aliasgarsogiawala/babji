import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://festive-hall-mumbai.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health check
def test_health(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "Babji" in data["message"] or "running" in data["message"].lower()


# Booking creation + list
def test_create_booking_and_list(client):
    payload = {
        "function_type": "Wedding",
        "date": "2026-06-15",
        "time": "19:00",
        "guests": 100,
        "name": "TEST_John Doe",
        "phone": "+919999999999",
        "email": "test@example.com",
        "message": "Test booking"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 201, f"Expected 201, got {r.status_code}: {r.text}"
    data = r.json()
    assert "id" in data and isinstance(data["id"], str)
    assert "created_at" in data
    assert data["function_type"] == "Wedding"
    assert data["guests"] == 100
    assert data["name"] == "TEST_John Doe"
    booking_id = data["id"]

    # GET list
    r2 = client.get(f"{API}/bookings")
    assert r2.status_code == 200
    lst = r2.json()
    assert isinstance(lst, list)
    ids = [b["id"] for b in lst]
    assert booking_id in ids


# Booking validation: guests=0 -> 400
def test_booking_guests_zero(client):
    payload = {
        "function_type": "Wedding", "date": "2026-06-15", "time": "19:00",
        "guests": 0, "name": "TEST_Bob", "phone": "+919999999999"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 400


# Booking validation: empty name -> 400
def test_booking_empty_name(client):
    payload = {
        "function_type": "Wedding", "date": "2026-06-15", "time": "19:00",
        "guests": 50, "name": "   ", "phone": "+919999999999"
    }
    r = client.post(f"{API}/bookings", json=payload)
    assert r.status_code == 400
