function createColumn(type) {
    return (...args) => {
        let options = {};

        const last = args.at(-1);

        if (
            last &&
            typeof last === "object" &&
            !Array.isArray(last)
        ) {
            const raw = args.pop();

            for (const key of Object.keys(raw)) {
                if (
                    !key.startsWith("__") &&
                    typeof raw[key] !== "function"
                ) {
                    options[key] = raw[key];
                }
            }
        }

        return {
            ...options,
            label: options.label ?? args[0],
            column_type: type
        };
    };
}

export const columnConfig = {
    Column: createColumn(undefined),
    TextColumn: createColumn("text"),
    NumberColumn: createColumn("number"),
    CheckboxColumn: createColumn("checkbox"),
    SelectboxColumn: createColumn("selectbox"),
    DateColumn: createColumn("date"),
    TimeColumn: createColumn("time"),
    DatetimeColumn: createColumn("datetime-local"),
    ProgressColumn: createColumn("progress"),
    LinkColumn: createColumn("link"),
    ImageColumn: createColumn("image"),
    ListColumn: createColumn("list"),
    JsonColumn: createColumn("json"),
    LineChartColumn: createColumn("line_chart"),
    BarChartColumn: createColumn("bar_chart"),
    AreaChartColumn: createColumn("area_chart")
};
