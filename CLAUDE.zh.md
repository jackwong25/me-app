# CLAUDE.zh.md

本文件为 Claude Code (claude.ai/code) 在本仓库工作时提供指导。

## 项目概述

**ME App** — 微信小程序，专注于哲学自省。核心功能：每日哲学名言/问题、AI驱动的思想转化、与哲学导师对话。

技术栈：微信小程序 + 微信云开发 + MiniMax AI API。

## 开发环境配置

### 1. 导入项目
打开微信开发者工具 → 导入项目 → 选择 `me-app` 文件夹（不是 `miniprogram/`）。`cloudfunctions/` 目录必须位于项目根目录。

### 2. 配置云环境
在 `miniprogram/app.js` 中，找到 `wx.cloud.init()` 并更新 `env` 为你的云环境 ID。

### 3. 部署云函数
在微信开发者工具中，右键点击 `cloudfunctions/` 下的每个文件夹，选择"上传并部署"：
- `cloudfunctions/generateDailyContent`
- `cloudfunctions/getThoughts`
- `cloudfunctions/saveThought`

### 4. 配置 AI API
在微信云控制台 → 数据库，创建集合 `config`，添加记录：
- `_id`：`ai_config`
- `minimax_api_key`：你的 API key

### 5. 构建与预览
在微信开发者工具中点击"编译"进行预览。

## 项目架构

```
me-app/
├── miniprogram/              # 前端（小程序）
│   ├── pages/               # 页面组件
│   │   ├── splash/          # 启动页（含墨迹动画）
│   │   ├── index/           # 首页 - 每日名言与问题
│   │   ├── write/           # 思想书写 / 转化
│   │   └── history/         # 历史思想存档
│   ├── components/          # 可复用 UI 组件（呼吸指示器等）
│   ├── cloudfunctions/      # 云函数（运行在微信云端）
│   │   ├── generateDailyContent/
│   │   ├── getThoughts/
│   │   └── saveThought/
│   ├── utils/               # 工具函数
│   ├── config/              # 配置文件
│   └── assets/              # 静态资源
└── cloudfunctions/          # miniprogram/cloudfunctions 的别名（供微信工具使用）
```

## 设计系统

严格遵循 `DESIGN-SPEC-v1.0.md`。关键约束：

### 色彩
| Token | 色值 | 用途 |
|-------|------|------|
| `--ink-black` | `#1a1a1a` | 主要文字（禁止使用纯 `#000`） |
| `--paper-white` | `#fafaf8` | 背景（禁止使用纯 `#fff`） |
| `--warm-gray` | `#8c8c7a` | 次要文字 |
| `--bamboo` | `#5a7a5a` | 成功/积极 |
| `--autumn` | `#c4a35a` | 高亮 |
| `--cinnabar` | `#b85c5c` | 警告（尽量少用） |

### 字体
- 中文：思源宋体（Source Han Serif CN）
- 英文：Playfair Display
- 文字和背景禁止使用纯黑/纯白

### 间距
以 4px 为基础单位。常用值：4、8、16、24、32、48、64px。

### 交互
- 自定义导航：`navigationStyle: custom`（透明导航栏）
- 手势：上滑→历史，下滑→刷新
- 长按首页 → 触发思想转化
- 页面切换动画：300ms ease-in-out
- 呼吸指示器动画：4s 无限循环 ease-in-out

## 云函数

所有云函数位于 `miniprogram/cloudfunctions/`：
- `generateDailyContent`：获取/生成每日名言、问题和卡片
- `getThoughts`：获取用户的历史思想
- `saveThought`：保存转化后的思想

AI 调用使用存储在 `config` 集合 `ai_config` 中的 MiniMax API。

## 数据存储

- **本地**：`wx.getStorageSync()` 存储用户偏好和缓存的思想
- **云端**：微信云数据库
  - `config` 集合：AI API 密钥
  - `thoughts` 集合：用户保存/转化的思想

## 关键文件

- `miniprogram/app.js` — 应用入口、云初始化、全局错误处理
- `miniprogram/app.json` — 页面路由、自定义导航配置
- `miniprogram/app.wxss` — 全局样式（变量、重置）
- `DESIGN-SPEC-v1.0.md` — 权威设计规范
- `PRD-v0.2.md` — 产品需求与愿景
