#!/bin/bash
# One render at a time on this machine. bash cartoons/render1.sh <film id> [--at=.. | --from=.. --to=..]
cd "$(dirname "$0")/.." || exit 1
L="$PWD/out/cartoons/.render.lock"; mkdir -p out/cartoons
export CHROMIUM=$(ls -d "$LOCALAPPDATA"/ms-playwright/chromium_headless_shell-1254/*/*.exe | head -1)
n=0; until mkdir "$L" 2>/dev/null; do o=$(cat "$L/pid" 2>/dev/null); if [ -n "$o" ] && ! kill -0 "$o" 2>/dev/null; then rm -rf "$L"; continue; fi; [ $((n++ % 12)) = 0 ] && echo "waiting for another render: $(cat $L/what 2>/dev/null)"; sleep 5; done
echo $$ > "$L/pid"; echo "$*" > "$L/what"; trap 'rm -rf "$L"' EXIT
node cartoons/render.mjs "$@" 2>&1 | tail -5
