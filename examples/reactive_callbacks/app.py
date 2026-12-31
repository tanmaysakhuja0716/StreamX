import viewbolt as st

st.session_state.setdefault("count", 0)
st.session_state.setdefault("saved", False)


def add(step):
    st.session_state.count += step


def flip():
    st.session_state.saved = not st.session_state.saved


def reset():
    st.session_state.count = 0
    st.session_state.saved = False


st.title("Reactive callbacks")
name = st.text_input("Name")
st.button("Add 2", on_click=add, args=(2,), disabled=not name)
st.button("Reset", on_click=reset)
bonus = st.checkbox("Add 1 on every change", on_change=add, args=(1,))
st.button("Toggle saved", on_click=flip)
double = st.session_state.count * 2
st.write("Count", st.session_state.count)
st.write("Double", double)
if st.session_state.saved:
    st.success("Saved")
st.write("Name", name)
