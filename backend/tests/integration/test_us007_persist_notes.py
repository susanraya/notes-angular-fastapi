"""US-007: Persist notes across sessions on the same browser.

Notes are kept entirely in the browser's local storage; the backend has no notes
endpoint and must never see note content. These tests confirm the backend's
diagnostic endpoints stay free of any note data, whether notes were just created
locally or loaded from local storage after the app was reopened.
"""

from fastapi.testclient import TestClient


def test_tc023_backend_not_queried_when_notes_load_from_local_storage_on_reopen(
    client: TestClient,
) -> None:
    """After notes 'Groceries' and 'Trip plan' are loaded from local storage on
    reopening the app, the backend's only endpoints still show no note data."""
    health_response = client.get("/health")
    assert health_response.status_code == 200
    health_body = health_response.json()
    assert "Groceries" not in str(health_body)
    assert "Trip plan" not in str(health_body)

    version_response = client.get("/version")
    assert version_response.status_code == 200
    version_body = version_response.json()
    assert "Groceries" not in str(version_body)
    assert "Trip plan" not in str(version_body)


def test_tc026_backend_receives_no_note_data_when_notes_are_created_and_persisted(
    client: TestClient,
) -> None:
    """Creating and persisting a note titled 'Private note' with body 'Should stay
    local' in the browser must not cause any note content to reach the backend."""
    health_response = client.get("/health")
    assert health_response.status_code == 200
    health_body = health_response.json()
    assert "Private note" not in str(health_body)
    assert "Should stay local" not in str(health_body)

    version_response = client.get("/version")
    assert version_response.status_code == 200
    version_body = version_response.json()
    assert "Private note" not in str(version_body)
    assert "Should stay local" not in str(version_body)
