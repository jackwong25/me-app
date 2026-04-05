# ME App 项目目录结构

> 所有项目相关资料统一存放于此  
> 位置：`~/workspaces/code/projects/me-app/`

## 目录结构

```
me-app/
├── 📁 docs/                          # 文档目录
│   ├── PRD-v0.1.md                   # 产品需求文档 v0.1
│   ├── PRD-v0.2.md                   # 产品需求文档 v0.2（当前）
│   ├── DESIGN-SPEC-v1.0.md           # 设计开发规范（最终确定）
│   ├── TECH-PLAN-v0.1.md             # 技术方案
│   └── SETUP-GUIDE.md                # 项目搭建指南
│
├── 📁 miniprogram/                   # 小程序前端代码
│   ├── app.js                        # 小程序入口
│   ├── app.json                      # 全局配置
│   ├── app.wxss                      # 全局样式
│   ├── sitemap.json                  # 站点地图
│   ├── project.config.json           # 项目配置
│   ├── project.private.config.json   # 私有配置（不提交）
│   │
│   ├── 📁 pages/                     # 页面目录
│   │   ├── index/                    # 首页（每日哲思）
│   │   │   ├── index.wxml
│   │   │   ├── index.wxss
│   │   │   └── index.js
│   │   ├── dialog/                   # 哲人对话
│   │   ├── transform/                # 哲思转化
│   │   ├── notes/                    # 思想札记
│   │   └── community/                # 社群共修
│   │
│   └── 📁 cloudfunctions/            # 云函数
│       ├── daily/                    # 每日内容
│       ├── dialog/                   # 对话处理
│       └── transform/                # 转化处理
│
├── 📁 assets/                        # 静态资源（待创建）
│   ├── 📁 sounds/                    # 音效文件
│   │   └── startup-bell.mp3          # 启动音效
│   ├── 📁 animations/                # 动画资源
│   │   └── ink-drop.json             # 墨滴动画 Lottie
│   └── 📁 images/                    # 图片资源
│       └── daily-cards/              # 每日卡片背景
│
├── 📁 content/                       # 内容数据（待创建）
│   └── daily-quotes-30days.json      # 30天每日内容
│
├── project.config.json               # 小程序项目配置
├── project.private.config.json       # 私有配置
└── README.md                         # 项目说明
```

## 文件命名规范

- 文档：`[类型]-[名称]-v[版本].md`
- 代码：小写，短横线连接
- 资源：`[功能]-[描述].[扩展名]`

## 重要提醒

⚠️ **所有 ME 项目相关文件必须存放于此目录下**  
⚠️ **禁止在项目外分散存放文件**  
⚠️ **每次修改后更新版本号**

## 当前状态

- [x] PRD v0.2 完成
- [x] 设计规范 v1.0 完成
- [ ] 音效资源（待添加）
- [ ] 动画资源（待添加）
- [ ] 30天内容数据（待生成）
