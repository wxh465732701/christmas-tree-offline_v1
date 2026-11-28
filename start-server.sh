#!/usr/bin/env bash
# 在 macOS / Linux 上双击或命令行运行：给页面起一个本地服务，然后自动打开浏览器
cd "$(dirname "$0")" || exit 1

PORT=8931
# 端口被占用时顺延
while command -v curl >/dev/null 2>&1 && curl -s "http://127.0.0.1:$PORT/" >/dev/null 2>&1; do
  PORT=$((PORT+1))
done

URL="http://127.0.0.1:$PORT/index.html"
echo "圣诞树页面地址: $URL"
echo "关掉这个窗口即停止服务。"

if command -v python3 >/dev/null 2>&1; then
  ( sleep 1; (open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null) ) &
  python3 -m http.server "$PORT" --bind 127.0.0.1
elif command -v python >/dev/null 2>&1; then
  ( sleep 1; (open "$URL" 2>/dev/null || xdg-open "$URL" 2>/dev/null) ) &
  python -m http.server "$PORT" --bind 127.0.0.1
else
  echo "未找到 Python。请安装 Python 3，或直接访问线上地址 https://hwescon.github.io/christmas-tree-v17.6/"
fi
