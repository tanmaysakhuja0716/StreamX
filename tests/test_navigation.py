from playwright.sync_api import expect

VIEWBOLT_FIXTURE = "navigation"


def login(page):
    page.get_by_role(
        "button", name="Login", exact=True
    ).click()

    expect(
        page.get_by_text("Home Page", exact=True)
    ).to_be_visible()


def logout(page):
    page.get_by_role(
        "button", name="Logout", exact=True
    ).click()

    expect(
        page.get_by_text("Login Page", exact=True)
    ).to_be_visible()


def test_initial_page(page):
    expect(
        page.get_by_text("Login Page", exact=True)
    ).to_be_visible()


def test_single_click_login(page):
    login(page)


def test_single_click_logout(page):
    login(page)
    logout(page)


def test_repeated_login_logout(page):
    for _ in range(5):
        login(page)
        logout(page)


def test_dashboard_navigation(page):
    login(page)

    page.get_by_role(
        "button", name="Dashboard", exact=True
    ).click()

    expect(
        page.get_by_text("Dashboard Page", exact=True)
    ).to_be_visible()

    expect(
        page.get_by_text("Total Users", exact=True)
    ).to_be_visible()


def test_return_to_home(page):
    login(page)

    page.get_by_role(
        "button", name="Dashboard", exact=True
    ).click()

    expect(
        page.get_by_text("Dashboard Page", exact=True)
    ).to_be_visible()

    page.get_by_role(
        "button", name="Home", exact=True
    ).click()

    expect(
        page.get_by_text("Home Page", exact=True)
    ).to_be_visible()


def test_login_after_refresh(page):
    page.reload()
    login(page)
    logout(page)


def test_protected_page(page):
    page.goto(page.url.rstrip("/") + "/dashboard")

    expect(
        page.get_by_text("Login Page", exact=True)
    ).to_be_visible()

    expect(
        page.get_by_text("Dashboard Page", exact=True)
    ).to_have_count(0)
