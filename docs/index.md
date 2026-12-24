# Caddy npm wrapper

Install the standard Caddy binary as a project dependency and invoke it from your package scripts.

## Getting started

```sh
pnpm add -D --allow-build=@b12k/caddy @b12k/caddy
```

The install script downloads the binary for your platform and verifies its published checksum.

## Usage

```sh
pnpm exec caddy version
pnpm exec caddy run --config Caddyfile
```

See the [Caddy documentation](https://caddyserver.com/docs/) for server configuration and CLI options.

## Reference

See the [project README](https://github.com/b12k/caddy#readme) for the complete usage and configuration reference.
