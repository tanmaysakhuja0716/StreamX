import viewbolt as st

st.title("Order history")
page = st.pagination(25, default=3, max_visible_pages=7, key="orders")
size = st.slider("Orders per page", 5, 20, 10)
first = (page - 1) * size + 1
last = page * size
st.write("Page", page)
st.write("Orders", first, "to", last)
customer = st.text_input("Customer", "Tanmay")
st.write("Customer", customer)
