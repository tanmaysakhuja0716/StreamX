const widget = `
label key help disabled label_visibility width
on_change args kwargs
`;

const textWidget = `
${widget} value placeholder max_chars live
`;

const selection = `
${widget} options format_func
`;

const button = `
label key help disabled type icon width
use_container_width on_click args kwargs
`;

const schema = {
    plotly_chart: `data figure_or_data width height config use_container_width`,
    altair_chart: `data altair_chart width height use_container_width`,
    vega_lite_chart: `data spec width height use_container_width`,
    graphviz_chart: `data figure_or_dot width height use_container_width`,
    map: `data latitude longitude color size zoom height width use_container_width`,
    pydeck_chart: `data zoom height width use_container_width`,
    input: `${textWidget} type`,
    text_input: `${textWidget} type`,
    text_area: `${textWidget} height`,

    number_input: `
        ${widget} min_value max_value value step
        format placeholder
    `,

    slider: `
        ${widget} min_value max_value value step format
    `,

    pagination: `num_pages default max_visible_pages width key on_change args kwargs disabled bind persist_state`,
    select_slider: `${selection} value`,
    checkbox: `${widget} value`,
    toggle: `${widget} value`,

    radio: `${selection} index horizontal captions`,

    selectbox: `
        ${selection} index placeholder accept_new_options
    `,

    multiselect: `
        ${selection} default placeholder
        max_selections accept_new_options
    `,

    pills: `${selection} default selection_mode`,
    segmented_control: `${selection} default selection_mode`,

    date_input: `
        ${widget} value min_value max_value format
    `,

    time_input: `${widget} value step`,
    color_picker: `${widget} value`,

    button,
    form_submit_button: `${button} `,
    download_button: `${button} data file_name mime`,
    link_button: `${button} url`,

    file_uploader: `
        ${widget} type accept_multiple_files max_upload_size
    `,

    camera_input: widget,
    audio_input: widget,
    datetime_input: `${widget} value min_value max_value step`,

    chat_input: `
        placeholder key max_chars disabled
        on_submit args kwargs width height
        accept_file file_type max_upload_size
    `,

    feedback: `options key disabled on_change args kwargs`,

    columns: `spec gap vertical_alignment border width`,

    container: `
        border key height width horizontal gap
        horizontal_alignment vertical_alignment
    `,

    tabs: `tabs width default key on_change args kwargs`,
    expander: `label expanded icon width`,
    popover: `label help icon disabled width use_container_width`,

    form: `
        key clear_on_submit enter_to_submit
        border width height
    `,

    metric: `
        label value delta delta_color help
        border width height label_visibility
        chart_data chart_type
    `,

    progress: `value text width`,

    dataframe: `
        data width height use_container_width
        hide_index column_order column_config
        key on_select selection_mode row_height
    `,

    data_editor: `
        data width height use_container_width
        hide_index column_order column_config
        num_rows disabled key on_change args kwargs
        row_height columns
    `,

    line_chart: `
        data x y x_label y_label color width height
        use_container_width
    `,

    bar_chart: `
        data x y x_label y_label color width height
        use_container_width horizontal stack sort
    `,

    area_chart: `
        data x y x_label y_label color width height
        use_container_width stack
    `,

    scatter_chart: `
        data x y x_label y_label color size
        width height use_container_width
    `,

    set_page_config: `
        page_title page_icon layout
        initial_sidebar_state menu_items
    `
};

const unsupported = {
    pagination: "bind persist_state",
    selectbox: "accept_new_options",
    multiselect: "accept_new_options",
    chat_input: "accept_file file_type max_upload_size",
    line_chart: "",
    bar_chart: "sort",
    area_chart: "",
    scatter_chart: ""
};

const required = {
    input: ["label"],
    text_input: ["label"],
    text_area: ["label"],
    number_input: ["label"],
    slider: ["label"],
    pagination: ["num_pages"],
    select_slider: ["label", "options"],
    checkbox: ["label"],
    toggle: ["label"],
    radio: ["label", "options"],
    selectbox: ["label", "options"],
    multiselect: ["label", "options"],
    pills: ["label", "options"],
    segmented_control: ["label", "options"],
    date_input: ["label"],
    time_input: ["label"],
    color_picker: ["label"],
    button: ["label"],
    file_uploader: ["label"],
    camera_input: ["label"],
    audio_input: ["label"],
    datetime_input: ["label"],
    download_button: ["label", "data"],
    link_button: ["label", "url"],
    expander: ["label"],
    popover: ["label"],
    form: ["key"],
    metric: ["label", "value"],
    progress: ["value"],
    columns: ["spec"],
    tabs: ["tabs"]
};

function words(value) {
    return value.trim().split(/\s+/).filter(Boolean);
}

function distance(a, b) {
    const dp = Array.from(
        { length: a.length + 1 },
        (_, i) => [i]
    );

    for (let j = 0; j <= b.length; j++) {
        dp[0][j] = j;
    }

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = Math.min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] +
                    (a[i - 1] === b[j - 1] ? 0 : 1)
            );
        }
    }

    return dp[a.length][b.length];
}

export function validateParameters(type, args, kwargs, fail) {
    if (!Object.prototype.hasOwnProperty.call(schema, type)) {
        return;
    }

    const allowed = words(schema[type]);
    const unavailable = words(unsupported[type] ?? "");

    for (const name of Object.keys(kwargs)) {
        if (
            name.startsWith("__") ||
            [
                "py_type",
                "py_metatype",
                "constructor",
                "prototype"
            ].includes(name) ||
            kwargs[name] === undefined
        ) {
            continue;
        }

        if (!allowed.includes(name)) {
            const nearest = [...allowed].sort(
                (a, b) => distance(name, a) - distance(name, b)
            )[0];

            const hint =
                nearest && distance(name, nearest) <= 3
                    ? ` Did you mean '${nearest}'?`
                    : "";

            fail(type, `Unknown parameter '${name}'.${hint}`);
        }

        if (unavailable.includes(name)) {
            fail(
                type,
                `Parameter '${name}' is currently not supported by ViewBolt.`
            );
        }
    }

    const needed = required[type] ?? [];

    needed.forEach((name, index) => {
        const positional = index < args.length;
        const keyword = kwargs[name] !== undefined;

        if (!positional && !keyword) {
            fail(type, `Missing required argument '${name}'.`);
        }

        if (positional && keyword) {
            fail(type, `Multiple values for argument '${name}'.`);
        }
    });
}
