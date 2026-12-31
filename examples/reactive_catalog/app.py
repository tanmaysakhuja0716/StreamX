# viewbolt: reactive
import viewbolt as st

opened = st.checkbox("Show calculator")
products = ["Book", "Pen", "Bag"]
prices = {"Book": 80, "Pen": 20, "Bag": 500}

if opened:
    index = st.slider("Product", 0, 2, 0)
    qty = st.slider("Quantity", 1, 10, 1)
    product = products[index]
    cost = prices[product] * qty
    st.write("Item", product)
    st.write("Total", cost)

customer = st.text_input("Customer", "Tanmay")
st.write("Customer", customer)
