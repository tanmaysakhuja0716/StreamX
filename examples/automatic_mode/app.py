import viewbolt as st

units = st.slider("Units", 1, 100, 5)
price = st.slider("Unit price", 10, 500, 80)
customer = st.text_input("Customer", "Tanmay")
gross = units * price
discount = gross // 10 if gross >= 1000 else 0
payable = gross - discount

st.text(f"Subtotal | {gross}")
st.text(f"Discount | {discount}")
st.text(f"Payable | {payable}")
st.text(f"Customer | {customer}")
