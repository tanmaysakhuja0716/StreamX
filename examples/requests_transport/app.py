import viewbolt as st
import requests

base = "http://127.0.0.1:8766"
st.title("ViewBolt transport")

if st.button("118 Multipart"):
    files = [
        ("docs", ("a.txt", "one", "text/plain")),
        ("docs", ("b.txt", [116, 119, 111], "text/plain")),
        ("tag", (None, "demo")),
        ("note", "hello")
    ]
    upload = requests.post(base + "/upload", files=files)
    st.write(upload.text)

if st.button("119 Session"):
    client = requests.Session()
    client.credentials = "omit"
    client.headers = {"X-Team": "blue"}
    client.params = {"page": 1}
    a = client.get(base + "/session")
    b = client.get(base + "/session", headers={"x-team": None}, params={"page": 2})
    c = client.get(base + "/session")
    st.write(a.text, b.text, c.text)
    try:
        client.cookies = {"dummy": "demo"}
        st.error("Cookie guard failed")
    except requests.exceptions.RequestException:
        st.success("Cookie guard PASS")
    client.close()

if st.button("120 Retry"):
    result = requests.get(base + "/retry", retries=2, backoff=0.1, retry_statuses=[500])
    st.write(result.status_code, result.text)
