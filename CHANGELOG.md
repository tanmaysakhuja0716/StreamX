# Changelog

All notable changes to StreamX are documented here.

## 0.6.0

### New Features

- Added browser context information through `st.context`.
- Added interactive pagination through `st.pagination`.
- Expanded browser-compatible Python Requests functionality.
- Improved hybrid Python package compatibility.

### Browser Context and Pagination

- Added `st.context` for accessing browser locale, timezone, UTC offset, application URL and embedding information.
- Added `st.pagination` for navigating paginated application content.

### Expanded Requests Compatibility

- Improved HTTP request parameter validation.
- Added clearer diagnostics for invalid and duplicate arguments.
- Improved query parameters, JSON, form data and file handling.
- Improved HTTP response handling and timeout compatibility.
- Added timeout tuple compatibility.
- Verified 135 out of 135 comparable checks against Python Requests 2.32.3.
- Documented seven browser-specific differences involving manual redirects, redirect history and cookie handling.

### Python Package Compatibility

- Improved automatic submodule import routing.
- Added support for selected package resources accessed through open().
- Improved compatibility with pure-Python third-party libraries.

## 0.5.0

### Automatic reactive execution

- Enable dependency analysis by default for development and production builds.
- Support a first-line `# streamx: full` directive for apps that rely on full reruns.
- Add an advanced planner using Beniget and gast for supported Python calculations.
- Reuse intermediate results and selected shared lists across dependent calculations.
- Track active conditional reads and analyze pure helpers across sibling files.
- Optimize selected numeric calculations and direct text updates.
- Report fallback reasons in browser diagnostics.

### Local verification

- 254 automated tests passed.
- 72 production-build edits passed across Warehouse, Tariff and Dispatch.
  All 36 edits in automatic mode completed without a full rerun.

## 0.4.0

### Experimental reactive execution

- Added an opt-in dependency graph and selective browser updates.
- Added support for selected conditional sections, session state and button actions.
- Added dependency-aware HTTP reads and selected button-triggered writes.
- Removed the extra 150 ms scheduler delay for committed reactive widget changes.
- Kept full reruns as the default and as a fallback for unsupported plans.

### Verification

- 220 automated tests passed locally.
- Checked 11 compiler compatibility cases and a hybrid fallback app.
- Added [examples and benchmark notes](docs/REACTIVE_RUNTIME.md).

## 0.3.0

### HTTP and Requests

- Expanded browser-compatible Requests functionality.
- Added Request and PreparedRequest support.
- Added Session.prepare_request() and Session.send().
- Added response hooks and callback chaining.
- Improved HTTP status and redirect handling.
- Added case-insensitive response header lookup.
- Added response elapsed time, links and request metadata.
- Expanded HTTP exception hierarchy.
- Improved authentication and Session configuration.
- Improved streaming, binary downloads and Unicode decoding.
- Added streaming response size enforcement.

### Error Handling

- Added centralized friendly runtime diagnostics.
- Added standardized error codes.
- Improved debug-mode integration.
- Improved dependency conflict messages.
- Prioritized native extension detection.
- Preserved browser and backend restrictions.

### Bug Fixes

- Fixed rendering of hybrid Python objects.
- Fixed Fraction and Decimal display handling.
- Improved hybrid initialization error reporting.
- Fixed HTTP charset detection.
- Improved Python exception presentation.

### Testing

- 27 HTTP regression tests passed.
- 128 automated regression tests passed.

## 0.2.0

### Hybrid Python Runtime

- Integrated Transcrypt and Brython execution.
- Added conditional hybrid runtime initialization.
- Added browser-side execution of compatible Python modules.
- Added automatic runtime selection based on application imports.
- Added hybrid support for static production builds.

### Python Package Support

- Added automatic discovery of installed Python distributions.
- Added compatible pure-Python package bundling.
- Added dependency resolution.
- Added submodule import support.
- Added selected package resource handling.
- Added selected dynamic import transformations.
- Added third-party package license collection.

### Python Object Interoperability

- Added Python object references across runtime boundaries.
- Added attribute and item access.
- Added selected arithmetic and comparison operations.
- Added iteration and membership operations.
- Added mutable argument synchronization.
- Improved Python exception reporting.
- Added hybrid object lifecycle management.
- Improved cache compatibility with hybrid objects.

### Compiler and Build Improvements

- Improved dependency-based runtime selection.
- Added conditional inclusion of hybrid runtime assets.
- Fixed compiler cache path handling for symlinked directories.
- Improved hybrid runtime initialization diagnostics.

### Compatibility

Selected functionality has been tested with:

- decimal
- fractions
- heapq
- textwrap
- humanize
- roman
- webcolors
- inflection
- stringcase
- python-slugify
- more-itertools
- beautifulsoup4
- soupsieve
- phonenumbers

Compatibility depends on package versions and runtime
requirements. Complete package compatibility is not guaranteed.

### Testing

- Passed 114 source regression tests.
- Passed 114 installed-wheel regression tests.
- Validated wheel and source distribution metadata.
- Tested selected hybrid applications through static builds.

### Known Limitations

- Native CPython extensions are unsupported by automatic
  package bundling.
- Some pure-Python libraries remain incompatible.
- Package resources and dynamic imports have partial support.
- Hybrid applications may require additional initialization
  time and larger production bundles.

## 0.1.2

- Improved popover chevron behavior.
- Added code clipboard support.

## 0.1.1

- Improved development server connection handling.

## 0.1.0

- Initial public release.
