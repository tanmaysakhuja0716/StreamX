import viewbolt as st
import requests

base = "http://127.0.0.1:8766"
st.title("Requests compatibility")

if st.button("115 Response"):
    result = requests.get(base + "/text")
    st.write(result.text)
    st.write(result.apparent_encoding)
    st.write(result.is_permanent_redirect)
    missing = requests.get(base + "/missing")
    try:
        missing.raise_for_status()
        st.error("Expected HTTPError")
    except requests.exceptions.HTTPError as err:
        st.write(err.response.status_code)

if st.button("116 Session"):
    client = requests.session()
    client.auth = requests.auth.HTTPBasicAuth(username="demo", password="pass")
    first = client.get(base + "/auth")
    second = client.get(base + "/auth", headers={"Authorization": "Bearer demo"})
    third = client.get(base + "/auth")
    st.write(first.text, second.text, third.text)
    client.close()

if st.button("117 Timeouts"):
    try:
        requests.get(base + "/slow-headers", timeout=(0.3, 2))
        st.error("Expected header timeout")
    except requests.exceptions.Timeout:
        st.success("Headers timeout")
    try:
        requests.get(base + "/slow-body", timeout=(2, 0.3))
        st.error("Expected read timeout")
    except requests.exceptions.ReadTimeout:
        st.success("Read timeout")
    recovered = requests.get(base + "/slow-body", timeout=(2, 3))
    st.write(recovered.text)
