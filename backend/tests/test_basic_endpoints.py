from __future__ import annotations
from decimal import Decimal

def test_create_influencer(client):
    res = client.post("/influencers/", json={"name": "Alice"})
    assert res.status_code == 201

    data = res.json()
    assert isinstance(data.get("id"), int)
    assert data["name"] == "Alice"

def test_create_offer(client):
    payload = {
        "title": "ACME Campaign",
        "description": "Promote ACME",
        "base_payout": {"type": "FIXED", "fixed_amount": "10.00"},
    }

    res = client.post("/offers/", json=payload)
    assert res.status_code == 201

    data = res.json()
    assert isinstance(data.get("id"), int)
    assert data["title"] == payload["title"]
    assert data["description"] == payload["description"]

    assert data["base_payout_type"] == "FIXED"
    assert data["base_cpa_amount"] is None
    assert Decimal(str(data["base_fixed_amount"])) == Decimal("10.00")

def test_get_offer(client):
    create_res = client.post(
        "/offers/",
        json={
            "title": "Offer To Fetch",
            "description": "Used for GET offer test",
            "base_payout": {"type": "CPA", "cpa_amount": "30.00"},
        },
    )
    assert create_res.status_code == 201
    offer_id = create_res.json()["id"]

    get_res = client.get(f"/offers/{offer_id}")
    assert get_res.status_code == 200

    data = get_res.json()
    assert data["id"] == offer_id
    assert data["title"] == "Offer To Fetch"
    assert data["description"] == "Used for GET offer test"
    assert data["base_payout_type"] == "CPA"
    assert Decimal(str(data["base_cpa_amount"])) == Decimal("30.00")
    assert data["base_fixed_amount"] is None

