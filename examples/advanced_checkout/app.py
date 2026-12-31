import viewbolt as st

qty = st.slider("Quantity", 1, 50, 5)
delivery = st.slider("Delivery", 0, 50, 10)
member = st.checkbox("Member")
discount = st.slider("Discount", 0, 20, 2)

values = [i*i for i in range(qty)]
subtotal = sum(values)
count = len(values)
if member:
    price = subtotal - discount
else:
    price = subtotal
payable = price + delivery

st.write("Count", count)
st.write("Payable", payable)
