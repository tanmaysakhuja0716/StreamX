import viewbolt as st

st.title("Technical App")
name = st.text_input("Enter name: ")
if name:
    st.subheader(f"Hello {name}")
if st.button("Continue", disabled=not name):
    st.success(f"{name}, you are registered")
if st.toggle("Show role"):
    st.info("Role selection is optional")
role = st.selectbox("Role", ["Student", "Developer", "Designer"])
st.write("Selected role", role)
if st.button("Show role details"):
    st.info(f"Current role: {role}")
