"""Integration tests for US-010: Access the app free of charge.

AC-018: the backend scaffold exposes no authentication, billing or account
gate. Notes are created and viewed entirely on the device, so the only
backend surface that exists at all is the health/version surface, and it
must answer without any token, account or payment information.
"""

from fastapi.testclient import TestClient


def test_tc003_scaffolded_backend_exposes_no_auth_billing_or_account_gate(
    client: TestClient,
) -> None:
    """No authentication header, account or payment information is sent with
    either call; both must succeed with 200 and require none of it."""
    health_response = client.get("/health")

    assert health_response.status_code == 200

    version_response = client.get("/version")

    assert version_response.status_code == 200
    assert version_response.json() is not None
