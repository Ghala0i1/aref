#!/bin/sh
ROOT=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
export PATH="$ROOT/.tools/node-v22.21.1-darwin-arm64/bin:$PATH"
cd "$ROOT"
exec npm run dev
