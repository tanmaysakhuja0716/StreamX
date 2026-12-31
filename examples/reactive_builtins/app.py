import viewbolt as st

st.set_page_config(page_title="Reactive controls", layout="wide")
st.title("Reactive controls")

if "count" not in st.session_state:
    st.session_state.count = 0
if "member" not in st.session_state:
    st.session_state["member"] = False

locked = st.checkbox("Lock increase")
if st.button("Increase", key="inc", disabled=locked):
    st.session_state.count += 1
if st.button("Toggle membership"):
    st.session_state.member = not st.session_state.member
if st.button("Reset counter and membership"):
    st.session_state.count = 0
    st.session_state.member = False

st.metric("Count", st.session_state.count, border=True)
st.progress(min(st.session_state.count, 10) / 10, text=f"Goal of 10 · {st.session_state.count} so far")
st.code(f"count = {st.session_state.count}", language="python")
if st.session_state.member:
    st.badge("Member")
else:
    st.caption("Guest")

rating = st.feedback("stars", key="rating")
if rating is not None:
    st.write("Rating", rating + 1)
