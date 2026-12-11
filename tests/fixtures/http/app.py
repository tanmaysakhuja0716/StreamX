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
