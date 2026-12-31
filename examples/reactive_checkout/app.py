# viewbolt: reactive
import viewbolt as st


def subtotal(count, price):
    amount = 0
    for i in range(count):
        amount = amount + price
    return amount


units = st.slider("Units", 1, 10, 2)
price = st.number_input("Price", 1, 500, 100)
member = st.checkbox("Member")
customer = st.text_input("Customer", "Tanmay")

gross = subtotal(units, price)
if member and gross >= 300:
    discount = gross // 10
else:
    discount = 0

payable = gross - discount
st.write("Subtotal", gross)

if discount > 0:
    st.write("Discount", discount)
    st.caption("Member discount applied")
elif member:
    st.caption("Reach 300 for the member discount")

st.write("Payable", payable)
st.write("Customer", customer)
