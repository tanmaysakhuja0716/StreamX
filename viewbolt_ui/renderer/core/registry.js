import { renderCameraInput } from "../components/camera_input.js";
import { renderHTML } from "../components/html.js";
import { renderSpace } from "../components/space.js";
import { renderTitle } from "../components/title.js";
import { renderText } from "../components/text.js";
import { renderInput } from "../components/input.js";
import { renderCheckbox } from "../components/checkbox.js";
import { renderButton } from "../components/button.js";
import { renderHeader } from "../components/header.js";
import { renderSubheader } from "../components/subheader.js";
import { renderCaption } from "../components/caption.js";
import { renderDivider } from "../components/divider.js";
import { renderWarning } from "../components/warning.js";
import { renderSuccess } from "../components/success.js";
import { renderInfo } from "../components/info.js";
import { renderError } from "../components/error.js";
import { renderCode } from "../components/code.js";
import { renderMarkdown } from "../components/markdown.js";
import { renderNumberInput } from "../components/number_input.js";
import { renderToggle } from "../components/toggle.js";
import { renderTextArea } from "../components/text_area.js";
import { renderRadio } from "../components/radio.js";
import { renderSelectbox } from "../components/selectbox.js";
import { renderDateInput } from "../components/date_input.js";
import { renderTimeInput } from "../components/time_input.js";
import { renderSlider } from "../components/slider.js";
import { renderPagination } from "../components/pagination.js";
import { renderSelectSlider } from "../components/select_slider.js";
import { renderColorPicker } from "../components/color_picker.js";
import { renderMetric } from "../components/metric.js";
import { renderProgress } from "../components/progress.js";
import { renderImage } from "../components/image.js";
import { renderAudio } from "../components/audio.js";
import { renderVideo } from "../components/video.js";
import { renderFileUploader } from "../components/file_uploader.js";
import { renderDownloadButton } from "../components/download_button.js";
import { renderLinkButton } from "../components/link_button.js";
import { renderExpander } from "../components/expander.js";
import { renderTabs } from "../components/tabs.js";
import { renderColumns } from "../components/columns.js";
import { renderContainer } from "../components/container.js";
import { renderSidebar } from "../components/sidebar.js";
import { renderEmpty } from "../components/empty.js";
import { renderSpinner } from "../components/spinner.js";
import { renderForm } from "../components/form.js";
import { renderFormSubmitButton } from "../components/form_submit_button.js";
import { renderWrite } from "../components/write.js";
import { renderJson } from "../components/json.js";
import { renderDataframe } from "../components/dataframe.js";
import { renderTable } from "../components/table.js";
import { renderMultiselect } from "../components/multiselect.js";
import { renderPills } from "../components/pills.js";
import { renderSegmentedControl } from "../components/segmented_control.js";
import { renderToast } from "../components/toast.js";
import { renderBadge } from "../components/badge.js";
import { renderHelp } from "../components/help.js";
import { renderException } from "../components/exception.js";
import { renderLatex } from "../components/latex.js";
import { renderLogo } from "../components/logo.js";
import {
    renderLineChart,
    renderBarChart,
    renderAreaChart,
    renderScatterChart,
    renderPlotlyChart
} from "../components/charts.js";
import { renderChatMessage } from "../components/chat_message.js";
import { renderChatInput } from "../components/chat_input.js";
import { renderStatus } from "../components/status.js";
import { renderPopover } from "../components/popover.js";
import { renderPageLink } from "../components/page_link.js";
import { renderFeedback } from "../components/feedback.js";
import { renderDialog } from "../components/dialog.js";
import {
    renderBalloons,
    renderSnow
} from "../components/celebration.js";





import { renderDataEditor } from "../components/data_editor.js";

import { renderAudioInput } from "../components/audio_input.js";
import { renderDatetimeInput } from "../components/datetime_input.js";

import { renderMap, renderPydeckChart } from "../components/map.js";

import {
    renderAltairChart,
    renderVegaLiteChart,
    renderGraphvizChart
} from "../components/charts.js";

const registry = {
    altair_chart: renderAltairChart,
    vega_lite_chart: renderVegaLiteChart,
    graphviz_chart: renderGraphvizChart,
    map: renderMap,
    pydeck_chart: renderPydeckChart,
    audio_input: renderAudioInput,
    datetime_input: renderDatetimeInput,
    camera_input: renderCameraInput,
    html: renderHTML,
    space: renderSpace,
    title: renderTitle,
    text: renderText,
    input: renderInput,
    checkbox: renderCheckbox,
    button: renderButton,
    header: renderHeader,
subheader: renderSubheader,
caption: renderCaption,
divider: renderDivider,
warning: renderWarning,
success: renderSuccess,
info: renderInfo,
error: renderError,
code: renderCode,
markdown: renderMarkdown,
number_input: renderNumberInput,
toggle: renderToggle,
text_area: renderTextArea,
radio: renderRadio,
selectbox: renderSelectbox,
date_input: renderDateInput,
time_input: renderTimeInput,
slider: renderSlider,
pagination: renderPagination,
select_slider: renderSelectSlider,
color_picker: renderColorPicker,
metric: renderMetric,
progress: renderProgress,
image: renderImage,
audio: renderAudio,
video: renderVideo,
file_uploader: renderFileUploader,
download_button: renderDownloadButton,
link_button: renderLinkButton,
expander: renderExpander,
tabs: renderTabs,
columns: renderColumns,
container: renderContainer,
sidebar: renderSidebar,
empty: renderEmpty,
spinner: renderSpinner,
form: renderForm,
form_submit_button: renderFormSubmitButton,
write: renderWrite,
json: renderJson,
dataframe: renderDataframe,
table: renderTable,
multiselect: renderMultiselect,
pills: renderPills,
segmented_control: renderSegmentedControl,
toast: renderToast,
badge: renderBadge,
help: renderHelp,
exception: renderException,
latex: renderLatex,
logo: renderLogo,
line_chart: renderLineChart,
bar_chart: renderBarChart,
area_chart: renderAreaChart,
scatter_chart: renderScatterChart,
plotly_chart: renderPlotlyChart,
chat_message: renderChatMessage,
chat_input: renderChatInput,
status: renderStatus,
popover: renderPopover,
page_link: renderPageLink,
feedback: renderFeedback,
dialog: renderDialog,
balloons: renderBalloons,
snow: renderSnow,
data_editor: renderDataEditor,
};



function editDistance(a, b) {
    const dp = Array.from(
        { length: a.length + 1 },
        () => Array(b.length + 1).fill(0)
    );

    for (let i = 0; i <= a.length; i++) {
        dp[i][0] = i;
    }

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

function suggestFunction(name) {
    const supported = [
        ...Object.keys(registry),
        "text_input",
        "set_page_config",
        "session_state",
        "cache_data",
        "cache_resource",
        "fragment",
        "rerun",
        "stop",
        "Page",
        "navigation"
    ];

    const matches = supported
        .map(item => ({
            name: item,
            distance: editDistance(name, item)
        }))
        .sort((a, b) => a.distance - b.distance);

    return matches[0]?.distance <= 3
        ? matches[0].name
        : null;
}

export function renderElement(element, widgetState) {
const renderer = Object.prototype.hasOwnProperty.call(
    registry,
    element.type
) ? registry[element.type] : null;

    if (!renderer) {
        const name = String(element.type);
        const suggestion = suggestFunction(name);

        throw new Error(
            `Invalid Streamlit Syntax: st.${name}() is not supported.` +
            (suggestion
                ? ` Did you mean st.${suggestion}()?`
                : "")
        );
    }

    if (
        element.type === "text" ||
        element.type === "title"
    ) {
        return renderer(element, widgetState);
    }

    const renderChildren = (children, parent) => {
        children.forEach(child => {
            const wrapper = document.createElement("div");
            wrapper.className = "viewbolt-element";

            const component = renderElement(child, widgetState);

            if (component) {
                wrapper.appendChild(component);
                parent.appendChild(wrapper);
            }
        });
    };

    return renderer(element, widgetState, renderChildren);
}
