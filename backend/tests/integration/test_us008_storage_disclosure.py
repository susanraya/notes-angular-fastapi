"""Integration tests for US-008: understand the on-device, no-sync nature of storage.

The acceptance criterion (AC-015) is about the app's displayed information/help
content, which lives in the frontend and is out of scope for backend
integration tests. The one integration-level test case for this story
(TC-006) instead checks that the backend's diagnostic endpoints carry no note
data, supporting the claim that notes are never sent to or held by the
server.
"""

from fastapi.testclient import TestClient


def test_tc006_diagnostic_endpoints_contain_no_note_data(client: TestClient) -> None:
    health_response = client.get("/health")

    assert health_response.status_code == 200
    health_body = health_response.json()
    assert isinstance(health_body, dict)
    for key, value in health_body.items():
        assert "note" not in key.lower()
        assert "note" not in str(value).lower()

    version_response = client.get("/version")

    assert version_response.status_code == 200
    version_body = version_response.json()
    assert isinstance(version_body, dict)
    for key, value in version_body.items():
        assert "note" not in key.lower()
        assert "note" not in str(value).lower()
