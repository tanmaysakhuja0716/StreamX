# Dynamic page paths

The existing navigation API accepts nested paths and parameters. Run
`viewbolt run app.py` from `examples/dynamic_routes` for a complete example.

```python
import viewbolt as st

def home():
    st.page_link("tickets/108", label="Open ticket")

def ticket():
    number = st.route_params["ticket_id"]
    st.write("Ticket", number)
    st.write("Path", st.route_path)
    if st.button("Next ticket"):
        st.switch_page("tickets/" + str(number + 1))

pg = st.navigation([
    st.Page(home, title="Overview", default=True),
    st.Page(ticket, title="Ticket", url_path="tickets/{ticket_id:int}")
])
pg.run()
```

- The default page uses the app root. Choose a static default. Existing
  single-segment pages, groups, file pages and visibility settings still work.
- Use `{name}` or `{name:str}` for one decoded segment. `{id:int}` accepts
  nonnegative decimal integers through 9007199254740991. Keep identifiers
  as strings if leading zeroes or larger values matter.
- Matching is case sensitive. At the first distinguishing segment, an exact
  literal wins, then an integer, then text. The order of registration does
  not affect this rule. Equivalent templates and repeated names are rejected.
- Dynamic pages stay out of the automatic menu. Pass a concrete app-relative
  path to `st.page_link` or `st.switch_page`, with or without a leading slash.
  Dynamic links support opening a new tab. Each concrete path scopes its widgets.
- Read `st.route_path` and `st.route_params` after calling `st.navigation`.
  Paths are relative to the configured base and exclude the query and fragment.
  Unknown paths keep the default-page redirect and alert.
- For portable routes use simple slugs without dots, slashes, braces, percent
  signs, query strings or fragments. Avoid renderer directory names at the root.
- Restore authentication before constructing navigation. For a private deep
  link, show login at the requested URL until signed in, then build navigation.
  Always check resource access in the API. URL parameters are user input.
- Desktop development serves nested routes directly. On static hosting, rewrite
  missing page paths to the app's index.html under the same base path. A plain
  file server without SPA rewrites may return 404 after refresh.
