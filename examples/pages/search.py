import viewbolt as st
import requests

st.title("Search Students")

name = st.text_input("Search Name")

if st.button("Search"):

    r = requests.get(
        "http://127.0.0.1:9000/search",
        params={
            "name": name,
            "marks": 90
        }
    )

    st.json(r.json())

if "students" in st.session_state:
    st.subheader("Shared Students Data")
    st.json(st.session_state.students)

if st.button("Back Home"):
    st.switch_page("pages/home.py")