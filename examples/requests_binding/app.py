import viewbolt as st
import requests

base = "http://127.0.0.1:8766"
st.title("Requests compatibility")
if st.button("Check accepted calls"):
    a = requests.get(base + "/query", {"page": 2}, timeout=5)
    st.write("GET params", a.text)
    b = requests.post(base + "/form", {"name": "Tanmay"}, json={"qty": 3})
    st.write("Form priority", b.text)
    c = requests.post(base + "/json", None, {"qty": 3})
    st.write("Positional JSON", c.text)
    d = requests.put(base + "/form", {"name": "Tanmay"})
    st.write("PUT", d.text)
    e = requests.patch(base + "/form", {"name": "Tanmay"})
    st.write("PATCH", e.text)
    client = requests.Session()
    f = client.get(base + "/query", {"page": 2}, timeout=5)
    st.write("Session GET", f.text)
    g = client.post(base + "/json", data={}, json={"qty": 3})
    st.write("Empty form and JSON", g.text)
    client.close()
    h = requests.request(method="GET", url=base + "/query", params={"page": 2})
    st.write("Keyword method and URL", h.text)

if st.button("Check rejected calls"):
    try:
        requests.get(base + "/unexpected", timout=5)
        st.error("Typo accepted")
    except requests.exceptions.RequestException as err:
        st.write(str(err))
    try:
        requests.get(base + "/unexpected", {"page": 2}, params={"page": 3})
        st.error("Duplicate accepted")
    except requests.exceptions.RequestException as err:
        st.write(str(err))
    try:
        requests.get(base + "/unexpected", json={"qty": 3})
        st.error("GET body accepted")
    except requests.exceptions.RequestException as err:
        st.write(str(err))
