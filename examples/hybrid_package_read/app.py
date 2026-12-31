import viewbolt as st
import textdistance

st.title("Package resource")
first = st.text_input("First", "kitten")
second = st.text_input("Second", "sitting")
st.write(textdistance.levenshtein(first, second))

if st.button("Run again"):
    st.write(textdistance.hamming("cat", "cut"))
