# viewbolt: reactive
import viewbolt as st
import math

x = st.slider("Square root", 1, 100, 25)
st.write(math.sqrt(x))
