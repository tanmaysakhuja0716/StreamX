import { validateParameters } from './parameter_schema.js';

const supported = new Set(`
title header subheader text caption markdown code divider
input text_input text_area number_input button checkbox toggle
radio selectbox multiselect pills segmented_control slider
pagination select_slider date_input time_input color_picker
success info warning error metric progress
image audio video file_uploader camera_input audio_input datetime_input
download_button link_button expander tabs columns container
sidebar empty spinner form form_submit_button write json
dataframe table data_editor toast badge help exception latex
logo map pydeck_chart line_chart bar_chart area_chart scatter_chart plotly_chart
altair_chart vega_lite_chart graphviz_chart
chat_message chat_input status popover page_link feedback
balloons snow html space write_stream set_page_config
`.trim().split(/\s+/));

export class ViewBoltValidationError extends Error {
    constructor(widget, message) {
        super(`st.${widget}(): ${message}`);
        this.name = 'ViewBoltValidationError';
        this.widget = widget;
    }
}

function fail(widget, message) {
    throw new ViewBoltValidationError(widget, message);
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

export function validateWidget(type, a, k) {
    validateParameters(type, a, k, fail);

    if (!supported.has(type)) {
        const nearest = [...supported].sort(
            (x, y) => distance(type, x) - distance(type, y)
        )[0];

        const hint = distance(type, nearest) <= 3
            ? ` Did you mean st.${nearest}()?`
            : '';

        fail(type, 'Unknown ViewBolt function.' + hint);
    }

    if (type === 'pagination') {
        const n = a.length ? a[0] : k.num_pages;
        const page = k.default === undefined ? 1 : k.default;
        const cap = k.max_visible_pages;
        if (a.length > 1) fail(type, 'Only num_pages can be positional.');
        if (!Number.isSafeInteger(n) || n < 1) fail(type, 'num_pages must be a positive integer.');
        if (!Number.isSafeInteger(page) || page < 1 || page > n)
            fail(type, 'default must be between 1 and num_pages.');
        if (cap != null && (!Number.isSafeInteger(cap) || cap < 0))
            fail(type, 'max_visible_pages must be a non-negative integer or None.');
        if (k.width !== undefined && !['content','stretch'].includes(k.width) &&
            !(Number.isSafeInteger(k.width) && k.width > 0)) fail(type, 'Invalid width.');
        if (k.disabled !== undefined && typeof k.disabled !== 'boolean')
            fail(type, 'disabled must be a boolean.');
    }

    function positive(value, name) {
        if (
            value != null &&
            (
                typeof value !== 'number' ||
                !Number.isFinite(value) ||
                value <= 0
            )
        ) {
            fail(type, `${name} must be a positive number.`);
        }
    }

    for (const name of [
        'on_click', 'on_change', 'on_submit', 'format_func'
    ]) {
        if (
            k[name] != null &&
            typeof k[name] !== 'function' &&
            !(name === 'on_click' && k[name] === 'ignore')
        ) {
            fail(type, `${name} must be callable.`);
        }
    }

    if (
        k.label_visibility != null &&
        !['visible', 'hidden', 'collapsed']
            .includes(k.label_visibility)
    ) {
        fail(type, 'Invalid label_visibility.');
    }

    if (
        ['button', 'download_button', 'link_button',
         'form_submit_button'].includes(type) &&
        k.type != null &&
        !['primary', 'secondary', 'tertiary'].includes(k.type)
    ) {
        fail(type, 'Invalid button type.');
    }

    if (['slider', 'number_input'].includes(type)) {
        const min = k.min_value ?? a[1];
        const max = k.max_value ?? a[2];
        const value = k.value ?? a[3];
        const step = k.step ?? a[4];

        if (
            typeof min === 'number' &&
            typeof max === 'number' &&
            min > max
        ) {
            fail(type, 'min_value cannot exceed max_value.');
        }

        positive(step, 'step');

        if (typeof value === 'number') {
            if (typeof min === 'number' && value < min) {
                fail(type, 'value cannot be below min_value.');
            }

            if (typeof max === 'number' && value > max) {
                fail(type, 'value cannot exceed max_value.');
            }
        }
    }

    if (['text_input', 'text_area', 'chat_input'].includes(type)) {
        if (
            k.max_chars != null &&
            (!Number.isInteger(k.max_chars) || k.max_chars < 0)
        ) {
            fail(type, 'max_chars must be a non-negative integer.');
        }
    }

    if ([
        'radio', 'selectbox', 'multiselect',
        'pills', 'segmented_control', 'select_slider'
    ].includes(type)) {
        const options = k.options ?? a[1] ?? [];

        if (!Array.isArray(options)) {
            fail(type, 'options must be a list or tuple.');
        }

        if (['radio', 'selectbox'].includes(type)) {
            const index = k.index !== undefined
                ? k.index
                : a[2];

            if (
                index != null &&
                (
                    !Number.isInteger(index) ||
                    index < 0 ||
                    index >= options.length
                )
            ) {
                fail(type, 'index is outside available options.');
            }
        }
    }

    if (type === 'multiselect') {
        if (
            k.max_selections != null &&
            (
                !Number.isInteger(k.max_selections) ||
                k.max_selections < 0
            )
        ) {
            fail(type, 'max_selections must be a non-negative integer.');
        }
    }

    if (type === 'columns') {
        const spec = a[0] ?? k.spec ?? 2;

        if (Array.isArray(spec)) {
            if (!spec.length) {
                fail(type, 'At least one column is required.');
            }

            spec.forEach(ratio => positive(ratio, 'Column ratio'));

            if (spec.some(ratio => typeof ratio !== 'number')) {
                fail(type, 'Column ratios must be numeric.');
            }
        } else if (!Number.isInteger(spec) || spec < 1) {
            fail(type, 'Expected a positive column count.');
        }
    }

    if (type === 'tabs') {
        const tabs = a[0] ?? k.tabs;

        if (
            !Array.isArray(tabs) ||
            !tabs.length ||
            tabs.some(label => typeof label !== 'string')
        ) {
            fail(type, 'Expected a non-empty list of tab names.');
        }
    }

    if (type === 'progress') {
        validateProgress(k.value ?? a[0]);
    }

    if (
        type === 'set_page_config' &&
        k.layout != null &&
        !['wide', 'centered'].includes(k.layout)
    ) {
        fail(type, 'layout must be wide or centered.');
    }
}

export function validateProgress(value) {
    if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 100 ||
        (!Number.isInteger(value) && value > 1)
    ) {
        fail(
            'progress',
            'Expected an integer from 0 to 100 or a float from 0.0 to 1.0.'
        );
    }
}
