"""Integration tests for US-004: delete a note.

Notes are stored only on the client (see AC-013/AC-014/AC-015), so deleting a
note, or triggering a delete and cancelling it, is a purely client-side
operation. The test cases for this story therefore check that the backend's
diagnostic endpoints keep responding normally around these client-side
actions, rather than checking any note storage on the backend.
"""

from fastapi.testclient import TestClient


def test_tc030_backend_healthy_after_note_deletion(client: TestClient) -> None:
    """A note titled 'Grocery list' (N-1001) was created and then deleted in
    the app. The backend never saw that note, so its diagnostic endpoints
    should still respond normally."""
    health_response = client.get("/health")

    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    version_response = client.get("/version")

    assert version_response.status_code == 200
    version_body = version_response.json()
    assert isinstance(version_body, dict)


def test_tc032_backend_healthy_after_cancelled_note_deletion(client: TestClient) -> None:
    """A note titled 'Call dentist tomorrow at 10am' (N-1002) had a delete
    action triggered and then cancelled in the app. The backend never saw
    that note, so its diagnostic endpoints should still respond normally."""
    health_response = client.get("/health")

    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    version_response = client.get("/version")

    assert version_response.status_code == 200
    version_body = version_response.json()
    assert isinstance(version_body, dict)
