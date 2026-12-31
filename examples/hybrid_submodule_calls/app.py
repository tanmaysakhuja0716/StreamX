import viewbolt as st
from word2number import w2n
from boltons import strutils

st.title("Submodule imports")
words = st.text_input("Number in words", "two hundred fifty")
title = st.text_input("Title", "Hello ViewBolt World!")
st.write(w2n.word_to_num(words))
st.write(strutils.slugify(title))

if st.button("Run again"):
    st.write(w2n.word_to_num("nine hundred fifty"))
    st.write(strutils.slugify("Tanmay Sakhuja 2026"))
