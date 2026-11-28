# 圣诞树 v17.6.5 · 离线版

来源：https://github.com/Hwescon/christmas-tree-v17.6 （单文件 three.js + MediaPipe 手势圣诞树）
本目录已把全部依赖下载到本地 `vendor/`，断网也能跑。

## 怎么打开

**必须用下面的方式启动本地服务，直接双击 index.html 是白屏。**

- Windows：双击 `启动服务.bat`
- macOS / Linux：终端里执行 `bash start-server.sh`

脚本会自动用 Python 起一个只监听 127.0.0.1 的本地服务，并打开 `http://127.0.0.1:8931/index.html`。
原因是浏览器禁止 `file://` 页面加载本地 ES 模块（CORS 限制），必须走 http。

没有 Python 的话，任意静态服务器都行，例如 `npx serve .`、VS Code 的 Live Server。

## 当 App 用（PWA，已内置）

这个包已经带了 `manifest.webmanifest` + `sw.js`，在手机浏览器里打开后：

1. 首次打开等 20~30 秒，Service Worker 会把 27MB 资源全部缓存（页面加载完即开始，无提示）
2. Safari：分享 → 添加到主屏幕；Chrome（Android）：菜单 → 安装应用 / 添加到主屏幕
3. 之后从桌面图标打开是全屏无地址栏，**断网也能用**

注意：PWA 安装要求 https 或 localhost。所以手机端要装，需要先把整个目录托管到任意 https 静态空间（自己的 GitHub Pages / OSS / 对象存储都行）；局域网 http 装不了，但能正常浏览。

## 目录结构

```
index.html                                  页面本体（唯一需要打开的文件）
manifest.webmanifest                        PWA 配置（名称、图标、全屏模式）
sw.js                                       离线缓存（22 个文件，约 27MB）
icons/                                      192/512/180/32 四种尺寸图标
start-server.sh / 启动服务.bat               本地服务启动脚本
vendor/three/build/three.module.js           three.js 0.160.0
vendor/three/examples/jsm/...                用到的 addons（Bloom 后期、RoomEnvironment 等）
vendor/mediapipe/tasks-vision/               MediaPipe 视觉任务库 + wasm 运行时
vendor/mediapipe/models/hand_landmarker.task 手势识别模型（7.5MB）
```

## 功能与依赖

- 3D 粒子圣诞树、飘雪、星尘、辉光后期 —— 纯本地
- 快捷键：`Space` 聚合 / `Z` 散开 / `X` 抓取照片
- 手势控制：需要浏览器摄像头授权。本地服务下 Chrome 会把 127.0.0.1 视为安全上下文，可以正常调用；模型推理全在本地，画面不出机器
- 上传的合影、背景音乐只存在浏览器本地 IndexedDB，刷新后仍在，不会上传

## 已知限制

- 需要支持 WebGL 的浏览器并开启硬件加速；不支持时会显示中文提示而不是一直转圈
- 上游把 `@import` 字体写在样式表中间，浏览器会忽略，所以 5 种字体风格实际一直走系统字体。本包保持这一原始观感，未做改动
