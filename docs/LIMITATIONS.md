# Limitations and Compatibility

StreamX is an early-stage independent Python frontend
framework with a browser-first execution architecture.

## Python Compatibility

StreamX compiles supported Python code into JavaScript.

It does not provide a complete CPython interpreter
inside the browser.

Not every Python language feature, native extension
or third-party library is supported.

## Hybrid Runtime Compatibility

StreamX uses Transcrypt and Brython to extend
browser-side Python compatibility.

The hybrid runtime has several limitations.

- Native CPython extensions are unsupported by
  automatic package bundling.
- Some pure-Python packages depend on unavailable
  standard library or operating system functionality.
- Dynamic imports and package resources have
  partial support.
- Object interoperability covers selected operations.
- Python and JavaScript semantics may differ.
- Package compatibility can vary between versions.
- Additional runtime assets increase download size
  and initialization time.
- Large dependency trees may increase build time.

Applications that do not require hybrid execution
can avoid Brython initialization.

See [Hybrid Runtime](HYBRID_RUNTIME.md).

## Streamlit Compatibility

StreamX is inspired by Streamlit syntax.

It is not a complete drop-in replacement for Streamlit.

Some APIs, parameters and execution behaviors differ.

## Browser Resources

StreamX shifts supported frontend computation to
the user's device.

This means application performance depends on:

- Device CPU performance
- Available memory
- Browser capabilities
- Application complexity
- Dataset size
- Network conditions for remote resources

Large computations may block the browser main thread.

## Server Resources

StreamX does not eliminate backend infrastructure.

Databases, authentication, protected business logic
and shared resources require appropriate services.

## Security

Compiled frontend code can be inspected and modified
by users.

Never trust client-side state for authorization,
payment validation or sensitive business operations.

## Networking

Browser networking is subject to:

- CORS
- Content security policies
- HTTPS and mixed-content restrictions
- Browser-managed cookies
- Network availability
- Server configuration

The requests bridge cannot bypass browser security.

## Storage

Browser storage has capacity limits and can be
disabled, cleared or restricted by the browser.

It is not a replacement for a secure shared database.

## Native System Access

Arbitrary operating-system commands, native sockets,
desktop automation and unrestricted filesystem access
are outside the supported browser execution model.

## Compatibility Testing

Python 3.13 has been used for development and testing.

The package declares Python 3.9 or newer, but all
declared Python versions have not yet been verified.

Automated browser testing has primarily used Chromium.

Full Firefox, Safari and other browser compatibility
has not yet been independently established.

## Project Maturity

The current development version has passed
254 automated regression tests.

This does not guarantee that every feature combination,
device or application workload is defect-free.

Performance and scalability benefits depend on the
application architecture and actual workload.

Public release preparation is ongoing.

## Reactive execution

The advanced planner supports selected flat, read-only lists shared by
calculations. Arbitrary mutation, dynamic imports and external package calls
can prevent selective execution. Keep side effects behind explicit actions
and check the behavior of apps that relied on reruns before upgrading.
CPU-intensive calculations can still block the browser thread.

See [reactive execution](REACTIVE_RUNTIME.md) for automatic mode selection, HTTP examples and fallback rules.
