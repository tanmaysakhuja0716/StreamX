import viewbolt as st

qty = st.slider("Quantity", 1, 100, 5)
age = st.slider("Age", 1, 100, 4)
discount = st.slider("Discount", 0, 50, 2)

total = sum(i*i for i in range(qty))
score = sum(i*2 for i in range(age))
final = total - discount

st.write("Total", total)
st.write("Score", score)
st.write("Final", final)
