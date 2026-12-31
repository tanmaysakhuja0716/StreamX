import viewbolt as st
import humanize
import roman
import webcolors
st.title("ViewBolt package test")
st.write(humanize.intcomma(1234567))
st.write(roman.toRoman(2026))
st.write(webcolors.name_to_hex("red"))
if st.button("Run again"):
    st.write(roman.toRoman(2027))
