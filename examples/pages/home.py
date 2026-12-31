import viewbolt as st

st.title("ViewBolt Multipage HTTP")

if "username" not in st.session_state:
    st.session_state.username = "Tanmay"

st.write("Welcome", st.session_state.username)

st.success("Synchronous page working")

if "students" in st.session_state:
    st.json(st.session_state.students)

if st.button("Open Students"):
    st.switch_page("pages/students.py")