# viewbolt: reactive
import viewbolt as st

use_second = st.checkbox("Use B")
first = st.slider("A", 1, 100, 10)
second = st.slider("B", 1, 100, 20)
selected = second if use_second else first
st.write("Selected", selected)
