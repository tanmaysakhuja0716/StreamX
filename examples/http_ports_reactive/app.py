import viewbolt as st
import httpx2 as hx

qty = st.slider("Quantity", 1, 10, 3)
customer = st.text_input("Customer", "Tanmay")
response = hx.get("http://localhost:8766/items", params={"qty": qty})
st.write("Total", response.json()["total"])
st.write("Customer", customer)
