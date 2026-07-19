"""Backend tests for Business Due Diligence API"""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://audit-portal-25.preview.emergentagent.com').rstrip('/')


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# --- Root ---
def test_root(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    assert "message" in r.json()


# --- Inquiries ---
VALID = {
    "full_name": "TEST User",
    "email": "test_bdd@example.com",
    "phone": "+61400000000",
    "company": "TEST Co",
    "service": "Business Valuation",
    "message": "Please contact me about services."
}


def test_create_inquiry_valid(api):
    r = api.post(f"{BASE_URL}/api/inquiries", json=VALID)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str)
    assert data["full_name"] == VALID["full_name"]
    assert data["email"] == VALID["email"]
    assert data["service"] == VALID["service"]
    assert "email_sent" in data
    assert "created_at" in data


def test_create_inquiry_invalid_email(api):
    payload = {**VALID, "email": "not-an-email"}
    r = api.post(f"{BASE_URL}/api/inquiries", json=payload)
    assert r.status_code == 422


def test_create_inquiry_missing_fields(api):
    r = api.post(f"{BASE_URL}/api/inquiries", json={"email": "a@b.com"})
    assert r.status_code == 422


def test_create_inquiry_empty_field(api):
    payload = {**VALID, "full_name": ""}
    r = api.post(f"{BASE_URL}/api/inquiries", json=payload)
    assert r.status_code == 422


def test_list_inquiries_ordered(api):
    # create two
    api.post(f"{BASE_URL}/api/inquiries", json={**VALID, "message": "first"})
    r2 = api.post(f"{BASE_URL}/api/inquiries", json={**VALID, "message": "second"})
    assert r2.status_code == 200
    latest_id = r2.json()["id"]

    r = api.get(f"{BASE_URL}/api/inquiries")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) >= 2
    # newest first
    assert items[0]["id"] == latest_id
