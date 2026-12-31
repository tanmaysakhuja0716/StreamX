import viewbolt as st

st.title("Browser context")
st.write("Locale", st.context.locale)
st.write("Time zone", st.context.timezone)
st.write("UTC offset (browser minutes)", st.context.timezone_offset)
st.write("App URL", st.context.url)
st.write("Embedded", st.context.is_embedded)
page = st.pagination(12, default=3, key="demo")
st.write("Page", page)
