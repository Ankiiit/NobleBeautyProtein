"""Backend API tests for Noble Beauty Protein - iteration 2."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/") or \
           "https://glow-protein-premium.preview.emergentagent.com"


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


class TestHealth:
    def test_health(self, api):
        r = api.get(f"{BASE_URL}/api/health", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert "sheets_configured" in data


class TestSubscribe:
    def test_subscribe_valid_landing(self, api):
        email = f"test_{uuid.uuid4().hex[:8]}@example.com"
        r = api.post(f"{BASE_URL}/api/subscribe",
                     json={"email": email, "source": "landing_page"}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["ok"] is True
        assert data["email"] == email
        assert data["forwarded_to_sheet"] is False

    def test_subscribe_exit_intent_source(self, api):
        email = f"test_exit_{uuid.uuid4().hex[:8]}@example.com"
        r = api.post(f"{BASE_URL}/api/subscribe",
                     json={"email": email, "source": "exit_intent"}, timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["ok"] is True
        assert data["email"] == email
        assert data["forwarded_to_sheet"] is False

    def test_subscribe_invalid_email(self, api):
        r = api.post(f"{BASE_URL}/api/subscribe",
                     json={"email": "not-an-email", "source": "landing_page"}, timeout=15)
        assert r.status_code in (400, 422)

    def test_subscribe_missing_email(self, api):
        r = api.post(f"{BASE_URL}/api/subscribe",
                     json={"source": "landing_page"}, timeout=15)
        assert r.status_code in (400, 422)

    def test_subscribe_idempotent_duplicate(self, api):
        email = f"test_dup_{uuid.uuid4().hex[:8]}@example.com"
        r1 = api.post(f"{BASE_URL}/api/subscribe",
                      json={"email": email, "source": "landing_page"}, timeout=15)
        assert r1.status_code == 200
        r2 = api.post(f"{BASE_URL}/api/subscribe",
                      json={"email": email, "source": "exit_intent"}, timeout=15)
        assert r2.status_code == 200
        assert r2.json()["ok"] is True


class TestSubscribersCount:
    def test_count(self, api):
        r = api.get(f"{BASE_URL}/api/subscribers/count", timeout=15)
        assert r.status_code == 200
        assert isinstance(r.json().get("count"), int)
