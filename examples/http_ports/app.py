import viewbolt as st
import requests
import httpx2 as hx

base = "http://localhost:8766"
st.title("ViewBolt HTTP · Step 160")
st.caption("Local example · Requests and HTTPX2")

if st.button("Compare both clients"):
    first = requests.get(base + "/items", params={"qty": 7}, timeout=(3, 5))
    first.raise_for_status()
    st.write("Requests", first.status_code, first.json()["total"])
    second = hx.post(base + "/items", json={"qty": 7}, timeout=5)
    second.raise_for_status()
    st.write("HTTPX2", second.status_code, second.json()["total"])
    if first.json()["total"] == 700 and second.json()["total"] == 700:
        st.success("Both clients returned 700")

if st.button("Session and HttpOnly cookie"):
    with requests.Session() as session:
        session.credentials = "include"
        session.headers.update({"X-Example": "ViewBolt"})
        start = session.get(base + "/start")
        start.raise_for_status()
    with hx.Client(base_url=base, credentials="include") as client:
        check = client.get("/check")
        st.write("HTTPX2 cookie check", check.status_code)
        if check.status_code == 200 and start.json()["header"] == "ViewBolt":
            st.success("Session header and cookie restored")
        else:
            st.error("Open the frontend at http://localhost:8765 and check the API terminal.")

if st.button("Read three lines"):
    with requests.get(base + "/lines", stream=True) as reply:
        for line in reply.iter_lines(chunk_size=2, decode_unicode=True):
            st.write(line)

if st.button("AsyncClient"):
    transport = hx.AsyncClient()
    try:
        result = transport.get(base + "/items", params={"qty": 4})
        st.write("AsyncClient", result.status_code, result.json()["total"])
    finally:
        transport.aclose()
