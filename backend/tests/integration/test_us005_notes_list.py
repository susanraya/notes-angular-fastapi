"""Integration tests for US-005: See all notes in a single flat list.

This story's notes list is implemented entirely with client-side browser
storage. The approved endpoints offer no note-related data to verify, so the
only backend-verifiable behavior is that the service is reachable. The list's
content, ordering and formatting are validated separately by e2e cases.
"""

from fastapi.testclient import TestClient


def test_tc033_backend_service_is_reachable(client: TestClient) -> None:
    """TC-033: Confirms the scaffolded backend responds (generic availability
    check); this does not verify the notes list's content, ordering or
    formatting."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
