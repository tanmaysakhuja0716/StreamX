import streamlit as st

st.title("Enumerate and Zip Test")

names = ["Apple", "Mango", "Banana"]
prices = [100, 200, 300]

if st.button("Test"):

    st.subheader("1. Enumerate")

    for i, name in enumerate(names):
        st.write(i, name)

    st.subheader("2. Zip")

    for name, price in zip(names, prices):
        st.write(name, price)

    st.subheader("3. Columns with enumerate")

    cols = st.columns(3)

    for i, name in enumerate(names):
        cols[i].write(name)

    st.subheader("4. Columns with zip")

    cols = st.columns(3)

    for col, name in zip(cols, names):
        col.write(name)

    st.subheader("5. Columns with context")

    cols = st.columns(3)

    for col, name in zip(cols, names):
        with col:
            st.write(name)