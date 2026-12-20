#!/bin/sh
# Screenshot an app screen at phone width (390 px). Needs tools/serve.py on 5200.
# Usage: tools/phone.sh '#/t/cloud' out.png [height]
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=520,${3:-2400} --virtual-time-budget=9000 --screenshot="$2" \
  "http://127.0.0.1:5200/tools/phone.html?h=${3:-2400}$1" >/dev/null 2>&1
echo "saved $2"
