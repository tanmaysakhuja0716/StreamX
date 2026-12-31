import viewbolt as st
import requests

BASE = "http://127.0.0.1:9000"

st.title("Students Dashboard")

st.write("User:", st.session_state.username)

try:
    r = requests.get(BASE + "/students")
    r.raise_for_status()

    st.session_state.students = r.json()

    st.json(st.session_state.students)

except requests.exceptions.RequestException as e:
    st.error(str(e))


def refresh_students():
    r = requests.get(BASE + "/students")
    st.session_state.students = r.json()


st.button(
    "Refresh Students",
    on_click=refresh_students
)

st.header("Add Student")

student_id = st.number_input("ID", min_value=1, step=1)
name = st.text_input("Name")
marks = st.number_input("Marks", min_value=0, max_value=100)

if st.button("Add Student"):

    r = requests.post(
        BASE + "/students/" + str(student_id),
        json={
            "name": name,
            "marks": marks
        }
    )

    st.json(r.json())

    refresh_students()

    st.success("Student added")

if st.button("Go Home"):
    st.switch_page("pages/home.py")