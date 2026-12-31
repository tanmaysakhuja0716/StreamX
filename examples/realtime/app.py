import viewbolt as st

st.set_page_config(page_title="ViewBolt Live Desk", layout="wide")
st.title("Live desk")
st.caption("Open a second tab to chat. Each tab gets its own guest number.")

feed = st.sse("http://127.0.0.1:8791/events", key="dashboard", events=["snapshot"], max_messages=10)
room = st.websocket("ws://127.0.0.1:8791/chat", key="room", auto_connect=True, reconnect=True, max_messages=25)

st.subheader("Live dashboard")
st.write("SSE", feed.status)
online = feed.json_value("online", 0)
clock = feed.json_value("clock", "Waiting for first snapshot")
st.metric("Connected chat tabs", online)
st.write("Server clock", clock)
st.caption(f"Event ID {feed.last_event_id}")
if st.button("Pause dashboard", disabled=not feed.connected):
    feed.close()
if st.button("Resume dashboard", disabled=feed.connected):
    feed.connect()

st.divider()
st.subheader("Team chat")
st.write("WebSocket", room.status)
st.code(room.transcript or "Waiting for messages")
message = st.text_input("Message", key="draft", max_chars=500)
if st.button("Send", disabled=not room.connected):
    room.send(message)
if st.button("Clear local chat"):
    room.clear_messages()
if st.button("Disconnect", disabled=not room.connected):
    room.close()
if st.button("Connect", disabled=room.connected):
    room.connect()
st.caption("Send /drop to simulate an interruption and watch the socket reconnect.")
