import viewbolt as st
from sx_calc import validate_quantity

st.title("Python runtime errors")
st.write("Click a button, then try Recover to clear the error.")
divide = st.button("Divide by zero")
helper = st.button("Helper error")
recover = st.button("Recover")

if divide:
    units = 0
    st.write(100 / units)

if helper:
    validate_quantity(-1)

if recover:
    st.success("Ready again")
