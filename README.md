# EchoFrame

EchoFrame 是一个移动优先的 AI 生活导演原型。用户上传三张不同的日常照片，AI 会寻找它们之间的隐藏关联，编织一个超出生活本身的故事，并生成电影感四格漫画。

## 本地运行

```bash
npm install
cp .env.example .env.local
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

## AI 后端

在 `.env.local` 中设置这些环境变量：

```bash
OPENAI_API_KEY=sk-proj-your-key
OPENAI_BASE_URL=https://api.openai-next.com/v1
OPENAI_TEXT_MODEL=gpt-5.5
OPENAI_IMAGE_MODEL=gpt-image-1.5
OPENAI_TIMEOUT_MS=120000
```

应用会调用：

- `/api/memory/analyze`：分析三张上传照片，并返回结构化记忆草稿。
- `/api/memory/generate-comic`：根据记忆草稿和导演模式生成四格漫画图片。

如果缺少 API Key 或生成失败，界面会显示错误，并允许用户使用本地示例继续完成流程。

## 脚本

```bash
npm run dev
npm run lint
npm run build
```
