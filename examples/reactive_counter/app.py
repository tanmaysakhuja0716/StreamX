# viewbolt: reactive
import viewbolt as st

st.session_state.setdefault("count", 0)

if st.button("Add"):
    st.session_state.count += 1

if st.button("Subtract"):
    st.session_state.count -= 1

if st.button("Reset"):
    st.session_state.count = 0

name = st.text_input("Name", "Tanmay")
double = st.session_state.count * 2
st.write("Count", st.session_state.count)
st.write("Double", double)
st.write("Name", name)
