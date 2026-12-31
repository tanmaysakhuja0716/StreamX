import time
import statistics
from playwright.sync_api import expect

VIEWBOLT_FIXTURE = "basic"


def test_runtime_stress(page):
    cdp = page.context.new_cdp_session(page)

    def snapshot():
        cdp.send("HeapProfiler.collectGarbage")

        heap = cdp.send("Runtime.getHeapUsage")
        dom = cdp.send("Memory.getDOMCounters")

        return {
            "heap_mb": heap["usedSize"] / 1024**2,
            "nodes": dom["nodes"],
            "documents": dom["documents"],
            "listeners": dom["jsEventListeners"]
        }

    errors = []
    timings = []

    page.on("pageerror", lambda error: errors.append(str(error)))

    button = page.get_by_role(
        "button", name="Increment", exact=True
    )

    def increment(i):
        start = time.perf_counter()

        button.click()

        expect(
            page.get_by_text("Count: " + str(i), exact=True)
        ).to_be_visible()

        return (time.perf_counter() - start) * 1000

    for i in range(1, 11):
        increment(i)

    before = snapshot()

    print("\nBaseline:", before)

    for i in range(11, 211):
        timings.append(increment(i))

        if (i - 10) % 50 == 0:
            print("Reruns:", i - 10, snapshot())

    after = snapshot()

    print("\nFinal:", after)

    print("Average interaction ms:",
          round(statistics.mean(timings), 2))

    print("P95 interaction ms:",
          round(sorted(timings)[189], 2))

    print("Heap growth MB:",
          round(after["heap_mb"] - before["heap_mb"], 2))

    print("DOM growth:",
          after["nodes"] - before["nodes"])

    print("Listener growth:",
          after["listeners"] - before["listeners"])

    print("Browser errors:", errors)

    assert errors == []

    expect(button).to_have_count(1)

    expect(
        page.get_by_text("Count: 210", exact=True)
    ).to_be_visible()
