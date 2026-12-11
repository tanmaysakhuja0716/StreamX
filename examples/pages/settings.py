import streamlit as st

st.title("Settings")

st.write("Current user:")
st.write(st.session_state.username)

if st.button("Reset Username"):
    st.session_state.username = "Guest"
    st.rerun()