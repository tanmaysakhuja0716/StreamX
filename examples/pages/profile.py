import streamlit as st

st.title("Profile")

name = st.text_input("Enter Name")

if st.button("Save Name"):
    st.session_state.username = name
    st.rerun()

st.page_link("pages/home.py", label="Back Home")