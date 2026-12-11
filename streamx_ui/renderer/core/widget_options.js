export function applyWidgetOptions(node, type, options, controls) {
    const {
        help,
        disabled,
        label_visibility,
        placeholder,
        max_chars,
        height,
        width
    } = options;

    if (help != null) {
        node.title = String(help);
    }

    for (const control of controls) {
        if (typeof disabled === 'boolean') {
            control.disabled =
                control.disabled || Boolean(disabled);
        }

        if (help != null) {
            control.title = String(help);
        }
    }

    const textTypes = [
        'input',
        'text_input',
        'text_area'
    ];

    if (textTypes.includes(type)) {
        const input = node.querySelector('input, textarea');

        if (input) {
            if (placeholder != null) {
                input.placeholder = String(placeholder);
            }

            if (
                max_chars != null &&
                Number.isInteger(Number(max_chars)) &&
                Number(max_chars) >= 0
            ) {
                input.maxLength = Number(max_chars);
            }

           if (type === 'text_input' || type === 'input') {
    const inputType =
    options.type ??
    options.py_metatype ??
    options.py_type;

    if (inputType === 'password') {
        input.type = 'password';
    } else if (inputType === 'default') {
        input.type = 'text';
    }
}

            if (type === 'text_area' && Number(height) > 0) {
                input.style.height = `${Number(height)}px`;
            }
        }
    }

    if (width === 'stretch') {
        node.style.width = '100%';
    } else if (width === 'content') {
        node.style.width = 'fit-content';
    } else if (typeof width === 'number' && width > 0) {
        node.style.width = `${width}px`;
        node.style.maxWidth = '100%';
    }

    const label = node.querySelector(':scope > label');

    if (label && !label.querySelector('input, select, textarea')) {
        if (label_visibility === 'hidden') {
            label.style.visibility = 'hidden';
        }

        if (label_visibility === 'collapsed') {
            label.style.display = 'none';
        }

        if (label_visibility && label_visibility !== 'visible') {
            for (const control of controls) {
                control.setAttribute(
                    'aria-label',
                    label.textContent
                );
            }
        }
    }
}