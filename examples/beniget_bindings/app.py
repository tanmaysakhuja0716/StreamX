import viewbolt as st

qty = st.slider("Qty", 1, 10, 3)
rate = st.slider("Rate", 1, 100, 10)
member = st.checkbox("Member")
customer = st.text_input("Customer", "Tanmay")


def subtotal(units):
    return units * rate


def bill(units):
    return round(max(0, subtotal(units) - 5), 2)


total = bill(qty) if member else 0
st.write("Total", total)
st.write("Customer", customer)
