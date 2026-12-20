#!/bin/sh
# Screenshot every scene of some lessons (needs: python3 tools/serve.py running on 5200).
# Usage: tools/shot.sh lesson-id[,lesson-id...] out.png [height]
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1100,${3:-1600} --virtual-time-budget=12000 --screenshot="$2" \
  "http://127.0.0.1:5200/tools/sheet.html?l=$1" >/dev/null 2>&1
echo "saved $2"
