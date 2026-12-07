"""US-002: View a note.

No note-retrieval endpoint exists in this architecture (only /health and
/version), so the only integration-level check available for AC-003 is that
the backend service the Note screen depends on is reachable and healthy. The
note content itself is verified by the e2e cases.
"""

from fastapi.testclient import TestClient


def test_tc008_backend_service_availability_check_as_prerequisite_for_viewing_a_note(
    client: TestClient,
) -> None:
    health_response = client.get("/health")

    assert health_response.status_code == 200
    assert health_response.json()["status"] == "ok"

    version_response = client.get("/version")

    assert version_response.status_code == 200
    assert version_response.json() != {}
