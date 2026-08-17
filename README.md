# English Learning Assistant

一个完全在本地运行的英语学习工具，覆盖词汇、听力、跟读、表达练习和 Topic 素材。

## 主要功能

- 18 个主题馆、72 个英语 Topic
- 每个 Topic 约 213 条词汇与表达，支持搜索、分类和发音
- 核心词音标、中英文释义、例句与高频搭配
- 双语场景对话和可播放例句
- 口语 Part 1–3 与写作参考解答
- 重点词汇、短语和逻辑连接词彩色标注
- 调用 macOS Premium / Enhanced 本地音源
- 学习进度保存在浏览器本机，不需要账户

## 本地启动

需要 Node.js 22.13 或更高版本，以及 macOS 自带的 Python 3。

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 3100
```

原生高质量语音需要同时运行：

```bash
python3 scripts/native_tts_server.py
```

也可以直接双击项目上一级目录中的 `启动英语学习.command`，它会同时启动网页和本机语音服务。

访问：<http://localhost:3100/>

## 检查

```bash
npm run build
node --test tests/*.test.mjs
```

## 数据与隐私

应用默认在本地运行。学习记录使用浏览器本地存储；语音由 macOS 本机生成，生成后的临时音频缓存在系统临时目录。
