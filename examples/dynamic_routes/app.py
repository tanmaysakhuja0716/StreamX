import viewbolt as st

st.set_page_config(page_title="ViewBolt · Routes", layout="wide")


def overview():
    st.title("Support desk")
    st.caption("Open a ticket, refresh the tab, then try Back and Forward.")
    st.page_link("tickets/108", label="Open ticket #108")
    st.page_link("teams/northstar/tickets/106", label="Northstar · Ticket #106")


def inbox():
    st.title("Tickets")
    for number in [106, 107, 108]:
        st.page_link("tickets/" + str(number), label="Ticket #" + str(number))
    st.page_link("tickets/new", label="New ticket")


def new_ticket():
    st.title("New ticket")
    st.caption("This static page takes priority over the ticket slug.")
    st.page_link("/tickets", label="Back to tickets")


def ticket():
    number = st.route_params["ticket_id"]
    st.title("Ticket #" + str(number))
    st.write("Current path", st.route_path)
    st.write("Team", st.route_params.get("team", "All teams"))
    if st.button("Next ticket"):
        st.switch_page("tickets/" + str(number + 1))
    st.page_link("tickets", label="Back to tickets")


def ticket_slug():
    st.title("Saved view")
    st.write(st.route_params["slug"])


pg = st.navigation([
    st.Page(overview, title="Overview", default=True),
    st.Page(inbox, title="Tickets", url_path="tickets"),
    st.Page(ticket_slug, title="View", url_path="tickets/{slug}"),
    st.Page(ticket, title="Ticket", url_path="tickets/{ticket_id:int}"),
    st.Page(ticket, title="Team ticket", url_path="teams/{team}/tickets/{ticket_id:int}"),
    st.Page(new_ticket, title="New ticket", url_path="tickets/new")
], position="top")
pg.run()
