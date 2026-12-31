# viewbolt: reactive
import viewbolt as st

qty = st.slider("Quantity", 1, 10, 2)
price = st.slider("Unit price", 10, 100, 50)
items = [0]
items[0] = qty
items.append(price)
subtotal = items[0] * items[1]
cart = {"total": 0}
cart["total"] = subtotal
st.write("Total", cart["total"])
customer = st.text_input("Customer", "Tanmay")
st.write("Customer", customer)
