from playwright.sync_api import expect

VIEWBOLT_FIXTURE = "storage"


def visible(page, text):
    expect(
        page.get_by_text(text, exact=True)
    ).to_be_visible(timeout=10000)


def click(page, name):
    page.get_by_role(
        "button", name=name, exact=True
    ).click()


def test_storage_defaults(page):
    visible(page, "Username: Missing")
    visible(page, "Count: 0")
    visible(page, "Storage Size: 0")


def test_storage_save(page):
    click(page, "Save Data")
    visible(page, "Username: Tanmay")
    visible(page, "Count: 10")
    visible(page, "Storage Size: 2")


def test_storage_update(page):
    click(page, "Save Data")
    visible(page, "Count: 10")

    click(page, "Update Data")
    visible(page, "Count: 20")
    visible(page, "Storage Size: 2")


def test_storage_remove(page):
    click(page, "Save Data")
    visible(page, "Username: Tanmay")

    click(page, "Remove Data")
    visible(page, "Username: Missing")
    visible(page, "Storage Size: 1")


def test_storage_clear(page):
    click(page, "Save Data")
    visible(page, "Storage Size: 2")

    click(page, "Clear Data")
    visible(page, "Storage Size: 0")
    visible(page, "Username: Missing")


def test_persistent_refresh(page):
    click(page, "Save Data")
    visible(page, "Username: Tanmay")

    page.reload()

    visible(page, "Username: Tanmay")
    visible(page, "Count: 10")


def test_complex_data(page):
    click(page, "Save Complex Data")
    visible(page, "Profile Name: Tanmay")
    visible(page, "Profile Score: 60")

    page.reload()

    visible(page, "Profile Name: Tanmay")
    visible(page, "Profile Score: 60")


def test_session_storage_refresh(page):
    click(page, "Save Temporary")
    visible(page, "Temporary: Active")

    page.reload()

    visible(page, "Temporary: Active")


def test_storage_tab_isolation(page):
    click(page, "Save Data")
    click(page, "Save Temporary")

    visible(page, "Username: Tanmay")
    visible(page, "Temporary: Active")

    other = page.context.new_page()

    try:
        other.goto(page.url)

        visible(other, "Username: Tanmay")
        visible(other, "Temporary: Missing")
    finally:
        other.close()


def test_namespace_isolation(page):
    result = page.evaluate("""
        async () => {
            const {createStorage} = await import(
                '/core/storage.js'
            );

            const a = createStorage(localStorage, 'test-a');
            const b = createStorage(localStorage, 'test-b');

            try {
                a.set('name', 'First');
                b.set('name', 'Second');

                const isolated =
                    a.get('name') === 'First' &&
                    b.get('name') === 'Second';

                a.clear();

                return isolated &&
                    !a.has('name') &&
                    b.has('name');
            } finally {
                a.clear();
                b.clear();
            }
        }
    """)

    assert result is True
