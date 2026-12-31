# UI Component Reference

ViewBolt provides a collection of Streamlit-inspired
UI components rendered directly in the browser.

All examples use:

```python
import viewbolt as st
```

## Text and Content

| API | Purpose |
|---|---|
| st.title | Main heading |
| st.header | Section heading |
| st.subheader | Subsection heading |
| st.text | Plain text |
| st.write | General content |
| st.markdown | Markdown content |
| st.caption | Supporting text |
| st.code | Source code |
| st.latex | Mathematical expressions |
| st.html | HTML content |
| st.divider | Visual separator |
| st.space | Layout spacing |
| st.help | Help information |

Example:

```python
st.title("My Dashboard")
st.header("Overview")
st.markdown("**Welcome to ViewBolt**")
st.caption("Browser-side Python frontend")
st.divider()
```

## Input Widgets

| API | Purpose |
|---|---|
| st.text_input | Single-line text |
| st.text_area | Multiline text |
| st.number_input | Numeric input |
| st.checkbox | Boolean selection |
| st.toggle | Toggle switch |
| st.radio | Single selection |
| st.selectbox | Dropdown selection |
| st.multiselect | Multiple selections |
| st.slider | Range selection |
| st.select_slider | Selection from options |
| st.pills | Pill-style selection |
| st.segmented_control | Segmented selection |
| st.date_input | Date input |
| st.time_input | Time input |
| st.datetime_input | Date and time input |
| st.color_picker | Color selection |
| st.feedback | Feedback selection |

Example:

```python
name = st.text_input("Name")
age = st.number_input("Age", min_value=18)
volume = st.slider("Volume", 0, 100, 50)

language = st.selectbox(
    "Language",
    ["Python", "Java", "JavaScript"]
)

enabled = st.toggle("Enable notifications")

st.write(name, age, volume, language, enabled)
```

## Common Widget Parameters

Depending on the widget:

- label
- key
- help
- disabled
- label_visibility
- width
- on_change
- args
- kwargs

Text widgets additionally expose parameters such as
value, placeholder, max_chars and live.

Selection widgets expose options and format_func.

Always use unique keys when widgets would otherwise
have conflicting identities.

## Buttons and Actions

- st.button
- st.download_button
- st.link_button
- st.form_submit_button

```python
if st.button("Continue"):
    st.success("Button clicked")

st.download_button(
    "Download",
    data="Hello ViewBolt",
    file_name="hello.txt"
)

st.link_button("Visit Python", "https://python.org")
```

Button parameters include key, help, disabled, type,
icon, width, use_container_width, on_click, args and kwargs.

## Layout and Containers

- st.columns
- st.container
- st.sidebar
- st.tabs
- st.expander
- st.empty
- st.popover
- st.dialog
- st.form

```python
left, right = st.columns(2)

with left:
    st.metric("Users", 120)

with right:
    st.metric("Revenue", 5000)

with st.container(border=True):
    st.write("Content inside a bordered container")

with st.expander("More information"):
    st.write("Additional details")

with st.sidebar:
    st.title("Menu")
```

Container parameters:

- border
- key
- height
- width
- horizontal
- gap
- horizontal_alignment
- vertical_alignment

Column parameters:

- spec
- gap
- vertical_alignment
- border
- width

## Forms

```python
with st.form("profile"):
    name = st.text_input("Name")
    submitted = st.form_submit_button("Save")

if submitted:
    st.success("Saved " + name)
```

Form parameters include key, clear_on_submit,
enter_to_submit, border, width and height.

## Data Display

- st.table
- st.dataframe
- st.data_editor
- st.json
- st.metric
- st.progress

```python
records = [
    {"Name": "Tanmay", "Score": 95},
    {"Name": "Rahul", "Score": 90}
]

st.dataframe(records)
st.table(records)
st.json(records)
st.metric("Students", 2)
st.progress(0.75)
```

Dataframe parameters include:

- data
- width and height
- use_container_width
- hide_index
- column_order
- column_config
- key
- on_select
- selection_mode
- row_height

Data editor additionally exposes editing-related
parameters such as num_rows, disabled, on_change,
args, kwargs and columns.

## Charts and Visualization

Registered visualization types:

- st.line_chart
- st.bar_chart
- st.area_chart
- st.scatter_chart
- st.plotly_chart
- st.altair_chart
- st.vega_lite_chart
- st.graphviz_chart
- st.map
- st.pydeck_chart

```python
values = [10, 30, 20, 50, 80]

st.line_chart(values)
st.bar_chart(values)
st.area_chart(values)
```

Chart-specific parameters may include x, y, color,
size, width, height, stack and axis labels.

Registered chart renderers do not imply support for
the complete corresponding native Python libraries.

## Media and Files

- st.image
- st.audio
- st.video
- st.file_uploader
- st.camera_input
- st.audio_input
- st.logo

File uploader parameters include type,
accept_multiple_files and max_upload_size.

Camera and microphone functionality depends on
browser permissions and secure-context requirements.

## Status and Notifications

- st.success
- st.info
- st.warning
- st.error
- st.toast
- st.badge
- st.exception
- st.spinner
- st.status
- st.balloons
- st.snow

```python
st.success("Operation completed")
st.info("Application is ready")
st.warning("Check your input")
st.error("Something went wrong")
```

## Chat Components

```python
with st.chat_message("assistant"):
    st.write("Hello! How can I help?")

message = st.chat_input("Enter your message")

if message:
    with st.chat_message("user"):
        st.write(message)
```

## Page Configuration

```python
st.set_page_config(
    page_title="Dashboard",
    layout="wide"
)
```

Recognized parameters include page_title, page_icon,
layout, initial_sidebar_state and menu_items.

## Navigation and Runtime APIs

- st.Page
- st.navigation
- st.page_link
- st.session_state
- st.cache_data
- st.cache_resource
- st.fragment
- st.rerun
- st.stop

See the navigation and state management documentation.

## Explicitly Unsupported Parameters

The current parameter validator rejects:

| API | Unsupported parameters |
|---|---|
| st.selectbox | accept_new_options |
| st.multiselect | accept_new_options |
| st.chat_input | accept_file, file_type, max_upload_size |
| st.bar_chart | sort |

## Compatibility Notice

This reference describes registered component types,
known APIs and recognized parameters.

Parameter recognition does not guarantee complete
behavioral compatibility with Streamlit.

Not every component, parameter combination or browser
environment has been independently tested.

## Updates in v0.6.0

### Browser Context and Pagination

- Added `st.context` for accessing browser locale, timezone, UTC offset, application URL and embedding information.
- Added `st.pagination` for navigating paginated application content.
