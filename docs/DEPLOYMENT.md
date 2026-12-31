# Production Deployment

ViewBolt generates standalone frontend applications
containing compiled JavaScript and static assets.

A persistent Python UI execution server is not
required to run the generated production application.

## Build

    viewbolt build app.py --output production

The default output directory is dist.

The output directory must not already exist.

## Preview a Root Deployment

    npx --yes serve@14.2.4 -s production -l 8765

Open:

    http://localhost:8765

SPA routing allows direct navigation and refreshes
on supported nested application routes.

## Basic Static Preview

    python -m http.server 8765 --directory production

This can serve static files but does not provide
general SPA fallback routing for nested URLs.

## Subdirectory Deployment

Build an application for /myapp/:

    viewbolt build app.py \
        --output hosting/myapp \
        --base-path /myapp/

Create hosting/serve.json:

```json
{
    "rewrites": [
        {
            "source": "myapp/**",
            "destination": "/myapp/index.html"
        }
    ]
}
```

Start the preview server:

    npx --yes serve@14.2.4 hosting -l 8765

Open:

    http://localhost:8765/myapp/

## Hosting Configuration

Root production builds generate configuration files
for Netlify-style redirects and Vercel rewrites.

Other hosting environments must be configured
according to their SPA routing requirements.

Subdirectory deployments require appropriate
base-path and host-specific routing configuration.

## Production Build Behavior

The production builder:

- Compiles the application.
- Includes required frontend assets.
- Disables development diagnostics.
- Removes development hot-reload functionality.
- Removes standalone Python source files and
  development source maps from the generated output.
- May retain embedded Python package sources
  required by the hybrid runtime.
- Configures the deployment base path.

Compiled frontend code remains accessible to users.

## Hybrid Application Deployment

Hybrid applications use the standard ViewBolt build
command.

    viewbolt build app.py --output production

Install compatible application dependencies in
the build environment before compilation.

Depending on application requirements, the generated
output may include:

- Brython runtime
- Python standard library assets
- Compiled JavaScript application code
- Bundled Python module sources
- Package resources
- Hybrid runtime configuration
- Third-party notices

The browser executes supported Python operations
using the bundled runtime.

A persistent Python application execution server
is not required for supported frontend functionality.

Deploy the complete generated output directory.

Bundle size and initialization time depend on
application dependencies and target devices.

## Backend Services

Production frontend applications can communicate
with separately deployed backend APIs.

Use the actual production backend URL rather than
localhost addresses intended for development.

Configure HTTPS, CORS, authentication and authorization.

## Resource Model

Static hosting delivers the application files.

The user's browser performs supported frontend
computation using local CPU and memory.

This is the fundamental architectural motivation
behind ViewBolt.

Traditional server-driven Python applications depend
on server resources for application execution.

ViewBolt distributes supported frontend computation
across the devices of individual users rather than
centralizing that computation on a Python UI server.

Server-side resources are still required for backend
services, databases, hosting and network delivery.

ViewBolt reduces dependence on persistent server-side
UI execution rather than eliminating infrastructure.

## Verification Status

The following have been successfully tested locally:

- Root production deployment
- Subdirectory deployment
- Multipage navigation and refresh
- Browser-side state
- Persistent storage
- HTTP backend integration
- Standalone package installation
- Production builds from installed packages

The official ViewBolt website has been deployed
using a ViewBolt-generated static application on Vercel.

See [Official Website](https://github.com/tanmaysakhuja0716/ViewBolt).

Hybrid production builds have been tested locally.
Cloud deployment of hybrid applications requires
additional verification.
