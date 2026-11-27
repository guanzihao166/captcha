# Captcha Edge Console

基于 React、Arco Design 和 Node.js Edge Function 的人机验证工作台示例。

## 本地运行

```bash
npm install
npm run dev
```

## 验证模式

- **点击验证**：模拟复选框确认，适合低摩擦的显式挑战。
- **无感验证**：在前端展示风险信号，实际判断可放在边缘函数中。
- **滑动验证**：使用 `slider-landscape.png` 作为拼图背景，拖动滑块到目标位置。

## Edge API

`functions/api.js` 提供 `/api/challenge` 与 `/api/verify` 的无状态示例。它只依赖标准 `Request`、`Response` 和 Web Crypto API，可按 Cloudflare Pages Functions、Vercel Edge Functions 或其他边缘平台的入口约定接入。

> 生产环境请在服务端生成并签名 challenge，校验一次性 nonce、时间窗和服务端风险信号，不要只依赖浏览器提交的答案。
