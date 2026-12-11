import streamlit as st

st.title("Advanced Runtime Test")

if "submitted" not in st.session_state:
    st.session_state.submitted = ""

with st.form("profile"):
    name = st.text_input("Profile Name")
    submitted = st.form_submit_button("Save Profile")

    if submitted:
        st.session_state.submitted = name

st.write("Saved: " + st.session_state.submitted)

with st.expander("More Details"):
    st.write("Hidden Details Content")

tab1, tab2 = st.tabs(["Overview", "Settings"])

with tab1:
    st.write("Overview Content")

with tab2:
    st.write("Settings Content")

if "fragment_count" not in st.session_state:
    st.session_state.fragment_count = 0

@st.fragment
def counter_fragment():
    if st.button("Fragment Increment"):
        st.session_state.fragment_count += 1

    st.write("Fragment Count: " + str(st.session_state.fragment_count))

counter_fragment()

@st.dialog("Example Dialog")
def show_dialog():
    st.write("Dialog Content")

if st.button("Open Dialog"):
    show_dialog()

if "executions" not in st.session_state:
    st.session_state.executions = 0

@st.cache_data
def calculate(number):
    st.session_state.executions += 1
    return number * 2

result = calculate(10)

st.write("Cached Result: " + str(result))
st.write("Executions: " + str(st.session_state.executions))

st.button("Refresh Cache Test")

with st.sidebar:
    st.write("Sidebar Content")

with st.container():
    st.write("Container Content")

st.write("Advanced Runtime Complete")
