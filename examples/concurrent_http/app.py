import viewbolt as st
import requests

st.title("Three independent API calls")
st.caption("Each endpoint waits one second. Run the two buttons one at a time.")

if st.button("Sequential"):
    serial = requests.get_many([
        "http://127.0.0.1:8789/serial/profile",
        "http://127.0.0.1:8789/serial/orders",
        "http://127.0.0.1:8789/serial/alerts",
    ], max_concurrency=1, timeout=5)
    st.write(serial[0].text, serial[1].text, serial[2].text)

if st.button("Concurrent"):
    together = requests.get_many([
        "http://127.0.0.1:8789/group/profile",
        "http://127.0.0.1:8789/group/orders",
        "http://127.0.0.1:8789/group/alerts",
    ], max_concurrency=3, timeout=5)
    st.write(together[0].text, together[1].text, together[2].text)
