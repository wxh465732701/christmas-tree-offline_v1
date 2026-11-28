@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PORT=8931
echo 正在启动本地服务...
start "" "http://127.0.0.1:%PORT%/index.html"
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server %PORT% --bind 127.0.0.1
) else (
  where py >nul 2>nul
  if %errorlevel%==0 (
    py -m http.server %PORT% --bind 127.0.0.1
  ) else (
    echo 未找到 Python，请安装 Python 3 后重试。
    echo 或直接访问线上地址 https://hwescon.github.io/christmas-tree-v17.6/
    pause
  )
)
