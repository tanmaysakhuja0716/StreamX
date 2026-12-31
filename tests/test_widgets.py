from playwright.sync_api import expect


def test_page_title(page):
    expect(
        page.get_by_text("ViewBolt Browser Test", exact=True)
    ).to_be_visible(timeout=15000)


def test_text_input(page):
    field = page.locator('input[type="text"]').first
    field.fill("Tanmay")
    field.press("Tab")

    expect(
        page.get_by_text("Hello Tanmay", exact=True)
    ).to_be_visible()


def test_button(page):
    page.get_by_role("button", name="Increment", exact=True).click()

    expect(
        page.get_by_text("Count: 1", exact=True)
    ).to_be_visible()


def test_session_state(page):
    button = page.get_by_role(
        "button", name="Increment", exact=True
    )

    for i in range(1, 4):
        button.click()

        expect(
            page.get_by_text("Count: " + str(i), exact=True)
        ).to_be_visible()


def test_reset(page):
    page.get_by_role("button", name="Increment", exact=True).click()

    expect(
        page.get_by_text("Count: 1", exact=True)
    ).to_be_visible()

    page.get_by_role("button", name="Reset", exact=True).click()

    expect(
        page.get_by_text("Count: 0", exact=True)
    ).to_be_visible()


def test_callback(page):
    button = page.get_by_role(
        "button",
        name="Callback Increment",
        exact=True
    )

    for i in range(1, 4):
        button.click()

        expect(
            page.get_by_text(
                "Callback Count: " + str(i * 5),
                exact=True
            )
        ).to_be_visible()


def test_dynamic_columns(page):
    for i in range(1, 4):
        expect(
            page.get_by_text(
                "Column " + str(i),
                exact=True
            )
        ).to_be_visible()


def test_refresh(page):
    page.reload()

    expect(
        page.get_by_text(
            "ViewBolt Browser Test",
            exact=True
        )
    ).to_be_visible(timeout=15000)

    page.get_by_role(
        "button",
        name="Increment",
        exact=True
    ).click()

    expect(
        page.get_by_text("Count: 1", exact=True)
    ).to_be_visible()
