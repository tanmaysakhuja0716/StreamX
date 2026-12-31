import streamlit as st

st.title("ViewBolt Browser Test")

if "count" not in st.session_state:
    st.session_state.count = 0

if "callback_count" not in st.session_state:
    st.session_state.callback_count = 0

name = st.text_input("Enter name")

if name:
    st.write("Hello " + name)

if st.button("Increment"):
    st.session_state.count += 1

if st.button("Reset"):
    st.session_state.count = 0

st.write("Count: " + str(st.session_state.count))

def increment_callback(amount):
    st.session_state.callback_count += amount

st.button(
    "Callback Increment",
    on_click=increment_callback,
    args=(5,)
)

st.write(
    "Callback Count: " +
    str(st.session_state.callback_count)
)

cols = st.columns(3)

for i, col in enumerate(cols):
    col.write("Column " + str(i + 1))
