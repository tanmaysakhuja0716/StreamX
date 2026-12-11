import streamlit as st

if "logged_in" not in st.session_state:
    st.session_state.logged_in = False

def login():
    st.title("Login Page")

    if st.button("Login"):
        st.session_state.logged_in = True
        st.rerun()

def home():
    st.title("Home Page")
    st.success("You are logged in")

    if st.button("Logout"):
        st.session_state.logged_in = False
        st.rerun()

def dashboard():
    st.title("Dashboard Page")
    st.metric("Total Users", 100)

if st.session_state.logged_in:
    pg = st.navigation([
        st.Page(home, title="Home", default=True),
        st.Page(dashboard, title="Dashboard")
    ])
else:
    pg = st.navigation([
        st.Page(login, title="Login", default=True)
    ], position="hidden")

pg.run()
