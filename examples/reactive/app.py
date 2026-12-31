# viewbolt: reactive
import viewbolt as st

a = st.slider("Number", 1, 100, 10)
b = a * 2
c = a + 10
total = b + c
st.write("Total", total)

person = st.text_input("Name", "Tanmay")
st.write("Name", person)
st.write("Shared", person, total)
