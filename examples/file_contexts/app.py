import viewbolt as st


class Answer:
    def __enter__(self):
        return 42

    def __exit__(self, kind, error, trace):
        st.write("Context closed")
        return False


st.title("Files and contexts")
with Answer() as value:
    st.write("Answer", value)

upload = st.file_uploader("Choose a small TXT, CSV or JSON file", type=["txt", "csv", "json"])
if upload:
    text = st.files.read_text(upload)
    raw = st.files.read_bytes(upload)
    st.write("Bytes", len(raw))
    with open(upload, "r", encoding="utf-8-sig") as handle:
        first = handle.readline()
        st.write("First line", first)
    st.write("File closed", handle.closed)
    filename = st.files.metadata(upload)["name"]
    if filename.endswith(".csv"):
        rows = st.files.read_csv(upload)
        st.write("Rows", len(rows))
    if filename.endswith(".json"):
        obj = st.files.read_json(upload)
        st.json(obj)
    st.download_button("Save a text copy", text, file_name="copy.txt")
