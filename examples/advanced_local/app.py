import viewbolt as st
from sx_pricing import quote

qty = st.slider("Quantity", 1, 20, 5)
rate = st.slider("Rate", 1, 10, 3)
delivery = st.slider("Delivery", 0, 50, 10)
customer = st.text_input("Customer", "Tanmay")

subtotal = quote(qty, rate)
payable = subtotal + delivery
st.write("Subtotal", subtotal)
st.write("Payable", payable)
st.write("Customer", customer)
