# Changelog

All notable changes to StreamX are documented here.

## 0.2.0 (Unreleased)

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
