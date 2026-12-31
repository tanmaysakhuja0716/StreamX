import viewbolt as st

qty = st.slider("Quantity", 1, 50, 5)
rate = st.slider("Rate", 1, 50, 3)
customer = st.text_input("Customer", "TJ")

def calculate(n):
    squares = [i * i for i in range(n)]
    return sum(x for x in squares if x % 2 == 0) * rate

result = calculate(qty)
st.write("Score", result)
st.write("Customer", customer)
