import streamlit as st

st.title("Storage Regression Test")

if st.button("Save Data"):
    st.local_storage.set("username", "Tanmay")
    st.local_storage.set("count", 10)

if st.button("Update Data"):
    st.local_storage.set("count", 20)

if st.button("Remove Data"):
    st.local_storage.remove("username")

if st.button("Clear Data"):
    st.local_storage.clear()

if st.button("Save Temporary"):
    st.session_storage.set("temporary", "Active")

if st.button("Save Complex Data"):
    st.local_storage.set("profile", {
        "name": "Tanmay",
        "scores": [10, 20, 30]
    })

st.write("Username: " + str(st.local_storage.get("username", "Missing")))
st.write("Count: " + str(st.local_storage.get("count", 0)))
st.write("Temporary: " + str(st.session_storage.get("temporary", "Missing")))
st.write("Storage Size: " + str(st.local_storage.size()))

profile = st.local_storage.get("profile")

if profile:
    st.write("Profile Name: " + profile["name"])
    st.write("Profile Score: " + str(sum(profile["scores"])))

st.write("Storage Ready")
