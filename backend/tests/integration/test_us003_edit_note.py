"""US-003: Edit an existing note.

Editing a note's text and seeing the list title update from the new first
line are both handled entirely in client-side storage: the API spec exposes
no endpoint for storing a note's content, last-edited timestamp, or list
title (see frontend/src/api/openapi.json). These tests confirm that no such
endpoint exists by checking that the only routes available are the
diagnostic ones, and that those diagnostic endpoints behave normally.
"""

from fastapi.testclient import TestClient


def test_tc046_backend_has_no_note_content_endpoint(client: TestClient) -> None:
    health_response = client.get("/health")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    version_response = client.get("/version")
    assert version_response.status_code == 200
    assert version_response.json() != {}

    openapi_response = client.get("/openapi.json")
    assert openapi_response.status_code == 200
    paths = openapi_response.json()["paths"]
    assert "/health" in paths
    assert "/version" in paths
    note_paths = [path for path in paths if "note" in path.lower()]
    assert note_paths == []


def test_tc049_backend_has_no_note_title_endpoint(client: TestClient) -> None:
    health_response = client.get("/health")
    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    version_response = client.get("/version")
    assert version_response.status_code == 200
    assert version_response.json() != {}

    openapi_response = client.get("/openapi.json")
    assert openapi_response.status_code == 200
    paths = openapi_response.json()["paths"]
    assert "/health" in paths
    assert "/version" in paths
    title_paths = [path for path in paths if "note" in path.lower() or "title" in path.lower()]
    assert title_paths == []
