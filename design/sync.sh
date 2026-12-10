#!/bin/bash
# Copies design/tokens.css to every surface that uses it.
#   design/sync.sh          copy
#   design/sync.sh --check  exit 1 if any copy differs from design/tokens.css
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=design/tokens.css
TARGETS=(apps/barry-desktop/web/tokens.css experimental/tokens.css)
status=0
for t in "${TARGETS[@]}"; do
  if [ "${1:-}" = "--check" ]; then
    if ! cmp -s "$SRC" "$t"; then echo "out of date: $t (run design/sync.sh)"; status=1; fi
  else
    cp "$SRC" "$t"; echo "synced $t"
  fi
done
exit $status
