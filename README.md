# Frontend Project

这是从原仓库中拆分出的微信小程序前端独立项目。

目录来源：

- 原路径：`ai-employee-miniprogram/miniprogram`

启动方式：

1. 用微信开发者工具打开当前目录 `frontend-project`
2. 或先执行类型检查：

```bash
npm install
npm run lint
```

说明：

- 当前目录已包含小程序运行所需代码与配置
- 后端地址由 `config/env.ts` 控制
- 与后端已完全物理分离，可独立开发
