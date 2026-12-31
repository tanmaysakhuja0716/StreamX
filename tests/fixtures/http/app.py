import streamlit as st
import requests

BASE = "http://127.0.0.1:9012"

st.title("HTTP Regression Test")

if st.button("Test GET"):
    response = requests.get(BASE + "/users")
    st.write("GET Status: " + str(response.status_code))
    st.write("Users: " + str(len(response.json())))

if st.button("Test POST"):
    response = requests.post(
        BASE + "/users",
        json={"name": "Tanmay"}
    )
    st.write("POST Status: " + str(response.status_code))
    st.write("Created: " + response.json()["name"])

if st.button("Test PUT"):
    response = requests.put(
        BASE + "/users/1",
        json={"name": "Updated"}
    )
    st.write("PUT Status: " + str(response.status_code))
    st.write("Updated: " + response.json()["name"])

if st.button("Test DELETE"):
    response = requests.delete(BASE + "/users/1")
    st.write("DELETE Status: " + str(response.status_code))

if st.button("Test Params"):
    response = requests.get(
        BASE + "/search",
        params={"name": "Tanmay"}
    )
    st.write("Search: " + response.json()["name"])

if st.button("Test Headers"):
    response = requests.get(
        BASE + "/auth",
        headers={"Authorization": "Bearer test-token"}
    )
    st.write("Auth Status: " + str(response.status_code))

if st.button("Test Error"):
    try:
        response = requests.get(BASE + "/missing")
        response.raise_for_status()
    except Exception:
        st.write("HTTP Error Caught")

import api
from api import users

st.divider()

st.write("Module Users: " + str(len(users)))

st.write("Module Count: " + str(api.get_count()))

if st.button("Test Imported HTTP"):
    result = api.fetch_users()
    st.write("Imported Users: " + str(len(result)))

if st.button("Test Session"):
    session = requests.Session()

    session.headers.update({
        "Authorization": "Bearer test-token"
    })

    response = session.get(BASE + "/auth")
    st.write("Session Status: " + str(response.status_code))

    session.close()

if st.button("Test Timeout"):
    try:
        requests.get(BASE + "/slow", timeout=0.2)
        st.write("Timeout Failed")
    except requests.exceptions.Timeout:
        st.write("Timeout Caught")

if st.button("Test Streaming"):
    response = requests.get(
        BASE + "/users",
        stream=True
    )

    total = 0

    for chunk in response.iter_content(chunk_size=8):
        total += len(chunk)

    response.close()

    if total > 0:
        st.write("Streaming Passed")

if st.button("Test Prepared GET"):
    client = requests.Session()
    client.params.update({"name": "Tanmay"})
    req = requests.Request("GET", BASE + "/search")
    prepared = client.prepare_request(req)
    client.params.update({"name": "Changed"})
    st.write("Prepared path " + prepared.path_url)
    result = client.send(prepared, timeout=5)
    st.write("Prepared GET " + result.json()["name"])
    client.close()

if st.button("Test Prepared POST"):
    sender = requests.Session()
    post_req = requests.Request("POST", BASE + "/users", json={"name": "Before"})
    post_ready = post_req.prepare()
    post_ready.body = '{"name":"After"}'
    saved = sender.send(post_ready)
    st.write("Prepared POST " + saved.json()["name"])
    st.write("Sent method " + saved.request.method)
    sender.close()

def prepared_hook(reply):
    reply.step37 = "Hook passed"
    return reply

if st.button("Test Prepared Auth"):
    auth_client = requests.Session()
    auth_client.headers.update({"Authorization": "Bearer test-token"})
    auth_client.hooks["response"].append(prepared_hook)
    auth_req = requests.Request(method="GET", url=BASE + "/auth")
    direct = auth_req.prepare()
    inherited = auth_client.prepare_request(auth_req)
    denied = auth_client.send(direct)
    allowed = auth_client.send(inherited)
    st.write("Direct " + str(denied.status_code))
    st.write("Session " + str(allowed.status_code))
    st.write(allowed.step37)
    inherited.headers["Authorization"] = "Bearer changed"
    changed = auth_client.send(inherited)
    st.write("Edited " + str(changed.status_code))
    auth_client.close()


def record_metadata(reply):
    reply.hook_method = reply.request.method
    reply.hook_time = reply.elapsed.total_seconds()
    return reply

if st.button("HTTP metadata"):
    meta = requests.get(BASE + "/sx-lines")
    if meta.request.method == "GET" and meta.request.path_url == "/sx-lines":
        if meta.elapsed.total_seconds() >= 0 and meta.status_code == requests.codes.ok:
            if meta.links["next"]["title"] == "A, B" and meta.links["prev"]["url"] == "/users?page=1":
                st.write("Metadata passed")

if st.button("HTTP status"):
    unchanged = requests.get(BASE + "/sx-304")
    unchanged.raise_for_status()
    if unchanged.ok and unchanged.status_code == 304:
        try:
            missing = requests.get(BASE + "/missing")
            missing.raise_for_status()
        except requests.exceptions.HTTPError as http_err:
            if http_err.response.status_code == 404 and http_err.request.method == "GET":
                st.write("Status passed")

if st.button("HTTP session auth"):
    login = requests.Session()
    login.auth = requests.auth.HTTPBasicAuth("demo", "pass")
    first_basic = login.get(BASE + "/sx-basic")
    override_auth = login.get(BASE + "/auth", bearer_token="test-token")
    last_basic = login.get(BASE + "/sx-basic")
    login.close()
    if first_basic.ok and override_auth.ok and last_basic.ok:
        st.write("Auth override passed")

if st.button("HTTP session stream"):
    downloads = requests.Session()
    downloads.stream = True
    download = downloads.get(BASE + "/sx-lines")
    rows = []
    for line in download.iter_lines(chunk_size=1, decode_unicode=True):
        rows.append(line)
    download.close()
    plain = downloads.get(BASE + "/users", stream=False)
    downloads.close()
    if rows == ["café", "", "ViewBolt🙂", "end"] and len(plain.json()) == 3:
        st.write("Unicode stream passed")

if st.button("HTTP charset"):
    text_reply = requests.get(BASE + "/sx-charset", stream=True)
    parts = []
    for part in text_reply.iter_lines(chunk_size=2, decode_unicode=True, delimiter="|"):
        parts.append(part)
    text_reply.close()
    if parts == ["café", "one", "two"]:
        st.write("Charset passed")

if st.button("HTTP binary"):
    binary_reply = requests.get(BASE + "/sx-bytes")
    byte_count = 0
    for packet in binary_reply.iter_content(chunk_size=2):
        byte_count += len(packet)
    lengths = []
    for binary_line in binary_reply.iter_lines(chunk_size=1):
        lengths.append(len(binary_line))
    if byte_count == 5 and lengths == [3, 1]:
        st.write("Binary passed")

if st.button("HTTP size limit"):
    caught = 0
    try:
        requests.get(BASE + "/sx-bytes", max_response_bytes=3)
    except requests.exceptions.ResponseTooLarge:
        caught += 1
    try:
        limited = requests.get(BASE + "/sx-bytes", stream=True, max_response_bytes=3)
        for block in limited.iter_content(chunk_size=2):
            st.write("Unexpected chunk")
    except requests.exceptions.ResponseTooLarge:
        caught += 1
    if caught == 2:
        st.write("Size limit passed")

if st.button("HTTP invalid JSON"):
    invalid_reply = requests.get(BASE + "/sx-bad")
    try:
        invalid_reply.json()
    except requests.exceptions.InvalidJSONError as json_err:
        if json_err.response.status_code == 200:
            st.write("JSON hierarchy passed")

if st.button("HTTP validation"):
    invalid_count = 0
    try:
        requests.get("ftp://example.invalid/file")
    except requests.exceptions.InvalidSchema:
        invalid_count += 1
    try:
        requests.get(BASE + "/users", headers={"Bad Header": "x"})
    except requests.exceptions.InvalidHeader:
        invalid_count += 1
    if invalid_count == 2:
        st.write("Validation passed")

if st.button("HTTP reuse"):
    used = requests.get(BASE + "/sx-bytes", stream=True)
    for part in used.iter_content(chunk_size=2):
        pass
    try:
        for part in used.iter_content():
            pass
    except requests.exceptions.StreamConsumedError:
        st.write("Reuse guard passed")

if st.button("HTTP hooks"):
    hook_reply = requests.get(BASE + "/users", hooks={"response": record_metadata})
    if hook_reply.hook_method == "GET" and hook_reply.hook_time >= 0:
        st.write("Hook metadata passed")
