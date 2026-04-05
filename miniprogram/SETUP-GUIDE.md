# ME App - 搭建指南 v2.0

## 项目结构

```
me-app/                           ← 整个文件夹导入微信开发者工具
├── cloudfunctions/                ← 云函数（重要：必须在根目录）
│   ├── daily/
│   ├── dialog/
│   └── transform/
├── miniprogram/                  ← 小程序代码
│   ├── app.js
│   ├── app.json
│   ├── sitemap.json
│   └── pages/...
└── project.config.json            ← 项目配置
```

**注意**：导入项目时，选择整个 `me-app` 文件夹，而不是里面的 `miniprogram` 文件夹。

---

## 操作步骤

### 1. 导入项目
1. 打开微信开发者工具
2. 点击「导入项目」
3. 选择 `~/workspaces/code/projects/me-app` 文件夹
4. 填入 AppID（没有可以先不填）
5. 点击「导入」

### 2. 开通云开发
1. 点击顶部「云开发」
2. 开通云开发（免费）
3. 复制「环境 ID」

### 3. 配置环境 ID
1. 打开 `miniprogram/app.js`
2. 找到 `cloudEnv: 'YOUR_ENV_ID'`
3. 替换为你的环境 ID

### 4. 部署云函数
在微信开发者工具中，右键点击以下文件夹，选择「上传并部署」：
- `cloudfunctions/daily`
- `cloudfunctions/dialog`
- `cloudfunctions/transform`

### 5. 配置 AI API Key
1. 云开发控制台 → 数据库
2. 创建集合 `config`
3. 添加记录：
   - `_id`: `ai_config`
   - `minimax_api_key`: 你的 API Key

### 6. 测试
按「编译」查看效果。

---

## 常见问题

**Q: 右键没有"上传并部署"选项？**
A: 确保你导入的是整个 `me-app` 文件夹，而不是 `miniprogram` 文件夹。`cloudfunctions` 必须在项目根目录。

**Q: 页面显示空白？**
A: 检查 app.json 是否正确，页面路径是否匹配。

**Q: 云函数调用失败？**
A: 检查云函数是否部署成功，环境 ID 是否正确，AI API Key 是否配置。
