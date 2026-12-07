"""US-001: Create a new note.

The approved architecture exposes no endpoint to create, fetch or delete a
note, so neither TC-017 nor TC-019 can verify note creation, persistence or
discarding of empty notes at the integration level. Both cases are, by their
own description, general backend infrastructure smoke checks: they confirm
the service is reachable and reports its version. The behaviour described in
AC-001 and AC-002 is proven by the e2e cases referenced in each case
(C2 for AC-001, C4 and C5 for AC-002).
"""

from fastapi.testclient import TestClient


def test_tc017_backend_infrastructure_smoke_check(client: TestClient) -> None:
    """Confirms the backend service is reachable and reports its version.

    Does not verify note creation, persistence, or timestamping; that
    behaviour is proven by the e2e case C2, since no note-specific endpoint
    exists in the approved architecture.
    """
    health_response = client.get("/health")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    version_response = client.get("/version")
    assert version_response.status_code == 200
    assert "version" in version_response.json()


def test_tc019_backend_infrastructure_smoke_check(client: TestClient) -> None:
    """Confirms the backend service is reachable and reports its version.

    Does not verify whether an empty note is discarded; that behaviour is
    proven by the e2e cases C4 and C5, since no note-specific endpoint exists
    in the approved architecture.
    """
    health_response = client.get("/health")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    version_response = client.get("/version")
    assert version_response.status_code == 200
    assert "version" in version_response.json()
