import viewbolt as st
import math

n = st.slider("Number", 1, 100, 25)
st.write("Square root", math.sqrt(n))
