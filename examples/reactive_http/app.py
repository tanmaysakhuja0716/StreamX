# viewbolt: reactive
import viewbolt as st
import requests

url = "http://127.0.0.1:8877/items"
qty = st.slider("Quantity", 1, 10, 2)
customer = st.text_input("Customer", "Tanmay")
st.write("Customer", customer)

quote = requests.get(url, params={"qty": qty})
st.write("Quote", quote.json()["total"])

if st.button("Create"):
    created = requests.post(url, json={"qty": qty, "customer": customer})
    st.write("Created", created.status_code, created.text)

if st.button("Update"):
    updated = requests.put(url, json={"qty": qty})
    st.write("Updated", updated.status_code)

if st.button("Delete"):
    deleted = requests.delete(url)
    st.write("Deleted", deleted.status_code)
