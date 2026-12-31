# viewbolt: reactive
import viewbolt as st

qty = st.slider("Quantity", 1, 10, 2, key="units")
person = st.text_input("Customer", "Tanmay", key="customer")
bill = st.session_state.units * 100
st.write("Bill", bill)
st.write("Customer", st.session_state["customer"])
st.write("Order", st.session_state.customer, bill)
