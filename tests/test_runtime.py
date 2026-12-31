from playwright.sync_api import expect

VIEWBOLT_FIXTURE = "basic"


def test_browser_errors(page):
    errors = []

    page.on("pageerror", lambda error: errors.append(str(error)))

    page.reload()

    expect(
        page.get_by_text("ViewBolt Browser Test", exact=True)
    ).to_be_visible(timeout=15000)

    for i in range(1, 6):
        page.get_by_role(
            "button", name="Increment", exact=True
        ).click()

        expect(
            page.get_by_text("Count: " + str(i), exact=True)
        ).to_be_visible()

    assert errors == []


def test_repeated_reruns(page):
    for i in range(1, 21):
        page.get_by_role(
            "button", name="Increment", exact=True
        ).click()

        expect(
            page.get_by_text("Count: " + str(i), exact=True)
        ).to_be_visible()


def test_session_isolation(page):
    page.get_by_role(
        "button", name="Increment", exact=True
    ).click()

    expect(
        page.get_by_text("Count: 1", exact=True)
    ).to_be_visible()

    context = page.context.browser.new_context()

    try:
        other = context.new_page()
        other.goto(page.url)

        expect(
            other.get_by_text("Count: 0", exact=True)
        ).to_be_visible(timeout=15000)

    finally:
        context.close()


def test_html_injection(page):
    field = page.locator('input[type="text"]').first

    payload = '<img src=x onerror="window.injected=true">'

    field.fill(payload)
    field.press("Tab")

    expect(
        page.get_by_text("Hello " + payload, exact=True)
    ).to_be_visible()

    assert page.evaluate("window.injected !== true")


def test_no_duplicate_widgets(page):
    for i in range(1, 6):
        page.get_by_role(
            "button", name="Increment", exact=True
        ).click()

        expect(
            page.get_by_text("Count: " + str(i), exact=True)
        ).to_be_visible()

    expect(
        page.get_by_role(
            "button", name="Increment", exact=True
        )
    ).to_have_count(1)


def test_hot_reload(page):
    from pathlib import Path

    app = (
        Path(__file__).parent
        / "fixtures/basic/app.py"
    )

    original = app.read_text()

    try:
        app.write_text(
            original + '\nst.write("Hot Reload Verified")\n'
        )

        expect(
            page.get_by_text(
                "Hot Reload Verified", exact=True
            )
        ).to_be_visible(timeout=30000)

    finally:
        app.write_text(original)

        expect(
            page.get_by_text(
                "Hot Reload Verified", exact=True
            )
        ).to_have_count(0, timeout=30000)
