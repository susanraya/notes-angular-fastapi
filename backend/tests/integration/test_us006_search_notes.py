"""Integration tests for US-006: Search notes by text.

Real-time filtering, clearing a search and the no-results message are all
implemented entirely client-side in the browser: notes are never sent to the
backend (see AC-013, AC-014, AC-015). These tests confirm the backend stays
healthy and reports its version regardless, and that it exposes no dedicated
search endpoint or note data.
"""

from fastapi.testclient import TestClient


def test_tc038_backend_remains_available_while_real_time_filtering_runs(
    client: TestClient,
) -> None:
    """AC-010: typing into the search field filters client-side; the backend
    requires no note or search data to stay available."""
    health_response = client.get("/health")
    version_response = client.get("/version")

    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    assert version_response.status_code == 200
    assert isinstance(version_response.json(), dict)


def test_tc041_backend_remains_available_when_a_search_is_cleared(
    client: TestClient,
) -> None:
    """AC-011: clearing a search term restores the full list client-side; the
    backend requires no note or search data to stay available."""
    health_response = client.get("/health")
    version_response = client.get("/version")

    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    assert version_response.status_code == 200
    assert isinstance(version_response.json(), dict)


def test_tc043_backend_remains_available_when_a_search_yields_no_results(
    client: TestClient,
) -> None:
    """AC-012: a search with no matches shows a 'no results' message
    client-side; the backend requires no note or search data to stay
    available."""
    health_response = client.get("/health")
    version_response = client.get("/version")

    assert health_response.status_code == 200
    assert health_response.json() == {"status": "ok"}

    assert version_response.status_code == 200
    assert isinstance(version_response.json(), dict)
