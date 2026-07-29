#!/usr/bin/env bash

set -euo pipefail

project_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$project_dir"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js 22.12 or newer is required." >&2
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "Error: npm is required." >&2
  exit 1
fi

if ! node -e 'const [major, minor] = process.versions.node.split(".").map(Number); process.exit(major > 22 || (major === 22 && minor >= 12) ? 0 : 1)'; then
  echo "Error: Node.js 22.12 or newer is required; found $(node --version)." >&2
  exit 1
fi

if [[ ! -d node_modules ]]; then
  echo "Installing locked dependencies..."
  npm ci
fi

echo "Generating source and control indexes..."
npm run generate

host="${OPENDPDP_HOST:-127.0.0.1}"
port="${OPENDPDP_PORT:-4321}"

echo "Starting OpenDPDP at http://${host}:${port}/"
exec npm run dev -- --host "$host" --port "$port"
