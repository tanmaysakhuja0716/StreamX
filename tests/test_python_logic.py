import pytest
from playwright.sync_api import expect, sync_playwright

VIEWBOLT_FIXTURE = "python_logic"

CASES = [
    "Length",
    "Sum",
    "Minimum",
    "Maximum",
    "Sorted",
    "Reverse Sort",
    "Any",
    "All",
    "Absolute",
    "Round",
    "Map",
    "Filter",
    "List Comprehension",
    "Dict Comprehension",
    "Nested Equality",
    "Dictionary Equality",
    "Not Equal",
    "Dictionary Access",
    "Dictionary Default",
    "Default Arguments",
    "Keyword Arguments",
    "Variable Arguments",
    "Keyword Variable Arguments",
    "Starred Unpacking",
    "Enumerate",
    "Zip",
    "String Upper",
    "String Split",
    "Instance Check",
    "Key Error",
    "Index Error",
    "Zero Division"
]


@pytest.fixture(scope="module")
def logic_page(viewbolt_server):
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)

        try:
            page = browser.new_page()
            page.goto(viewbolt_server)

            expect(
                page.get_by_text(
                    "Python Logic Complete",
                    exact=True
                )
            ).to_be_visible(timeout=30000)

            yield page
        finally:
            browser.close()


@pytest.mark.parametrize("name", CASES)
def test_python_logic(logic_page, name):
    expect(
        logic_page.get_by_text(
            "\u2713 " + name + ": PASS",
            exact=True
        )
    ).to_be_visible(timeout=5000)


def test_logic_completion(logic_page):
    expect(
        logic_page.get_by_text(
            "Python Logic Complete",
            exact=True
        )
    ).to_be_visible()

    expect(
        logic_page.get_by_text(
            ": FAIL",
            exact=False
        )
    ).to_have_count(0)
