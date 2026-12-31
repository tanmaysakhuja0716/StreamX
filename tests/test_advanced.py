from playwright.sync_api import expect

VIEWBOLT_FIXTURE = "advanced"


def visible(page, text):
    expect(
        page.get_by_text(text, exact=True)
    ).to_be_visible(timeout=10000)


def click(page, name):
    page.get_by_role(
        "button", name=name, exact=True
    ).click()


def test_form_submission(page):
    field = page.locator('input[type="text"]').first
    field.fill("Tanmay")

    expect(
        page.get_by_text("Saved:", exact=True)
    ).to_be_visible()

    click(page, "Save Profile")
    visible(page, "Saved: Tanmay")


def test_form_update(page):
    field = page.locator('input[type="text"]').first

    field.fill("First")
    click(page, "Save Profile")
    visible(page, "Saved: First")

    field.fill("Second")
    click(page, "Save Profile")
    visible(page, "Saved: Second")


def test_expander(page):
    content = page.get_by_text(
        "Hidden Details Content", exact=True
    )

    expect(content).to_be_hidden()

    page.get_by_text(
        "More Details", exact=True
    ).click()

    expect(content).to_be_visible()


def test_tabs(page):
    visible(page, "Overview Content")

    page.get_by_text(
        "Settings", exact=True
    ).click()

    visible(page, "Settings Content")

    page.get_by_text(
        "Overview", exact=True
    ).click()

    visible(page, "Overview Content")


def test_fragment(page):
    for i in range(1, 4):
        click(page, "Fragment Increment")
        visible(page, "Fragment Count: " + str(i))


def test_dialog(page):
    click(page, "Open Dialog")
    visible(page, "Dialog Content")


def test_cache_result(page):
    visible(page, "Cached Result: 20")


def test_cache_reuse(page):
    visible(page, "Executions: 1")

    for _ in range(3):
        click(page, "Refresh Cache Test")
        visible(page, "Cached Result: 20")
        visible(page, "Executions: 1")


def test_sidebar(page):
    visible(page, "Sidebar Content")


def test_container(page):
    visible(page, "Container Content")


def test_runtime_completion(page):
    visible(page, "Advanced Runtime Complete")
