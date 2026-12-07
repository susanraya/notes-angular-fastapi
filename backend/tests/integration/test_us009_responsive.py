"""Integration tests for US-009: use the app on desktop and mobile browsers.

The layout itself (AC-016, AC-017) is checked at the UI level; these cases
check only the backend preconditions the test cases name -- that /health and
/version succeed before the main screen (desktop or mobile) loads.
"""

from fastapi.testclient import TestClient


def test_tc011_health_and_version_ok_before_desktop_main_screen_loads(
    client: TestClient,
) -> None:
    """Health and version checks must both succeed before the desktop main
    screen can load and be verified for a usable large-screen layout."""
    health_response = client.get("/health")
    assert health_response.status_code == 200

    version_response = client.get("/version")
    assert version_response.status_code == 200
    assert version_response.json()


def test_tc014_health_and_version_ok_before_mobile_main_screen_loads(
    client: TestClient,
) -> None:
    """Health and version checks must both succeed before the mobile main
    screen can load and be verified for an adapted, usable layout."""
    health_response = client.get("/health")
    assert health_response.status_code == 200

    version_response = client.get("/version")
    assert version_response.status_code == 200
    assert version_response.json()
