function validate(file) {
    if (!(file instanceof Blob)) {
        throw new Error("Invalid uploaded file");
    }
}

export const fileBridge = {
    async read_text(file) {
        validate(file);
        return await file.text();
    },

    async read_json(file) {
        validate(file);
        return JSON.parse(await file.text());
    },

    async read_bytes(file) {
        validate(file);
        return Array.from(
            new Uint8Array(await file.arrayBuffer())
        );
    },

    metadata(file) {
        validate(file);

        return {
            name: file.name,
            size: file.size,
            type: file.type,
            last_modified: file.lastModified
        };
    },

    async read_csv(file) {
        validate(file);

        const text = await file.text();
        const rows = [];

        let row = [];
        let field = "";
        let quoted = false;

        for (let i = 0; i < text.length; i++) {
            const char = text[i];

            if (char === '"') {
                if (quoted && text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    quoted = !quoted;
                }
            } else if (char === ',' && !quoted) {
                row.push(field);
                field = "";
            } else if (
                (char === '\n' || char === '\r') &&
                !quoted
            ) {
                row.push(field);
                rows.push(row);

                row = [];
                field = "";

                if (char === '\r' && text[i + 1] === '\n') {
                    i++;
                }
            } else {
                field += char;
            }
        }

        if (field.length || row.length) {
            row.push(field);
            rows.push(row);
        }

        return rows;
    }
};