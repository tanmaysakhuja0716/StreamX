import streamlit as st

st.title("StreamX + Transcrypt")

name = st.text_input("Enter your name")
age = st.number_input("Enter your age")

if age >= 18:
    status = "Adult"
else:
    status = "Minor"

st.write("Hello", name)
st.write("Age:", age)
st.write("Status:", status)

numbers = [10, 20, 30, 40, 50]

total = sum(numbers)

st.write("Numbers:", numbers)
st.write("Total:", total)

def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

st.write("Factorial:", factorial(5))