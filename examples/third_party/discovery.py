import streamx as st
import inflection
import stringcase
import roman

st.title("StreamX package discovery")
st.write(inflection.ordinalize(21))
st.write(stringcase.snakecase("StreamXTest"))
st.write(roman.toRoman(2026))
if st.button("Run again"):
    st.write(inflection.ordinalize(42))
