# ME App 设计开发文档 v1.0
## Design Specification for Implementation

> 文档状态：最终确定 ✅  
> 适用方案：方案 B（结构重塑）  
> 生成日期：2026-03-26  
> 设计顾问：qiaomu-design-advisor

---

## 1. 设计原则

### 1.1 核心理念
- **极简**：一个页面只允许一个视觉焦点
- **哲思向**：天-人-地三段式结构（启发-留白-实践）
- **极致审美**：每一个像素都有存在的理由

### 1.2 设计隐喻
ME 不是一个"工具"，而是一个"空间"。用户不是来"操作"，而是来"修行"。

---

## 2. 色彩系统

### 2.1 主色板

```css
:root {
  /* 核心色 */
  --ink-black: #1a1a1a;           /* 墨黑 - 主文字 */
  --paper-white: #fafaf8;         /* 宣纸白 - 背景 */
  --warm-gray: #8c8c7a;           /* 暖灰 - 辅助文字 */
  
  /* 点缀色（极少量使用）*/
  --bamboo: #5a7a5a;              /* 竹林绿 - 成功/积极 */
  --autumn: #c4a35a;              /* 秋叶金 - 高亮 */
  --cinnabar: #b85c5c;            /* 朱砂红 - 警示 */
  
  /* 透明度层级 */
  --text-primary: rgba(26, 26, 26, 0.9);
  --text-secondary: rgba(26, 26, 26, 0.6);
  --text-tertiary: rgba(26, 26, 26, 0.4);
  --divider: rgba(26, 26, 26, 0.08);
}
```

### 2.2 使用规范

| 场景 | 色值 | 说明 |
|------|------|------|
| 主标题/正文 | `#1a1a1a` | 墨黑，90% 透明度 |
| 背景 | `#fafaf8` | 宣纸白，微暖 |
| 辅助文字 | `rgba(26,26,26,0.6)` | 次要信息 |
| 禁用状态 | `rgba(26,26,26,0.4)` | 提示文字 |
| 分割线 | `rgba(26,26,26,0.08)` | 极淡分隔 |

**禁忌**：
- ❌ 不要使用纯黑 `#000000`（刺眼）
- ❌ 不要使用纯白 `#ffffff`（冰冷）
- ❌ 不要使用超过 3 种颜色（破坏极简）

---

## 3. 字体系统

### 3.1 字体选择

| 用途 | 字体 | 备选 |
|------|------|------|
| 中文标题/正文 | 思源宋体（Source Han Serif CN） | 霞鹜文楷 |
| 英文/数字 | Playfair Display | Cormorant Garamond |
| 系统提示 | 系统默认无衬线 | - |

### 3.2 字号规范

```css
/* 每日一语 */
.daily-quote {
  font-size: 24px;
  line-height: 1.6;
  font-weight: 400;
  letter-spacing: 0.02em;
}

/* 每日一问 */
.daily-question {
  font-size: 18px;
  line-height: 1.8;
  font-weight: 400;
}

/* 辅助文字 */
.caption {
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-secondary);
}

/* 极小文字 */
.tiny {
  font-size: 12px;
  line-height: 1.4;
  color: var(--text-tertiary);
}
```

### 3.3 排版规范

- 中文段落每行 25-35 字为宜
- 标题使用 tracking-tight（字间距收紧）
- 正文使用 tracking-normal
- 数字用等宽字体（`font-variant-numeric: tabular-nums`）

---

## 4. 间距系统

### 4.1 基准网格

以 **4px** 为基准：

```
4px   → 图标内边距、细线高度
8px   → 文字与图标间距、紧凑内边距
16px  → 卡片内边距、按钮 padding
24px  → 模块间距、列表项间距
32px  → 大模块间距
48px  → 屏幕边距（手机）
64px  → 大区块间距
```

### 4.2 格式塔原则

- **组内间距 < 组间间距**
- 相关信息物理靠近
- 不相关信息用留白隔开

---

## 5. 页面布局

### 5.1 首页结构（三段式）

```
┌─────────────────────────┐  ← 顶部安全区 (44px)
│                         │
│    ┌───────────────┐    │
│    │               │    │
│    │   每日一语     │    │  ← 天（启发）
│    │   24px 字体    │    │
│    │               │    │
│    │   ——作者      │    │
│    │               │    │
│    └───────────────┘    │
│                         │
│         ○               │  ← 呼吸指示器（动画）
│                         │
│    ┌───────────────┐    │
│    │               │    │
│    │   每日一问     │    │  ← 地（实践）
│    │   18px 字体    │    │
│    │               │    │
│    │  ┌──────────┐ │    │
│    │  │ 写下思考 │ │    │  ← 按钮
│    │  └──────────┘ │    │
│    │               │    │
│    └───────────────┘    │
│                         │
└─────────────────────────┘  ← 底部安全区 (34px)
```

### 5.2 尺寸规范

| 元素 | 尺寸 |
|------|------|
| 屏幕边距 | 48px（左右） |
| 卡片内边距 | 32px |
| 按钮高度 | 48px |
| 按钮圆角 | 24px（全圆角） |
| 呼吸指示器 | 8px 圆点 |

---

## 6. 交互设计

### 6.1 手势系统

| 手势 | 动作 | 反馈 |
|------|------|------|
| 上滑 | 查看历史 | 页面从底部滑入，300ms |
| 下滑 | 刷新今日 | 墨滴晕开动画，松手刷新 |
| 长按 | 触发哲思转化 | 轻微震动 + 弹出输入框 |
| 左滑 | 返回上一页 | 页面从左侧滑入，300ms |

### 6.2 按钮状态

```css
.btn-primary {
  background: var(--ink-black);
  color: var(--paper-white);
  height: 48px;
  padding: 0 32px;
  border-radius: 24px;
  font-size: 16px;
  transition: all 200ms ease;
}

.btn-primary:active {
  transform: scale(0.96);
  opacity: 0.9;
}

.btn-primary:disabled {
  opacity: 0.4;
}
```

### 6.3 转场动画

| 场景 | 时长 | 曲线 |
|------|------|------|
| 启动动画 | 3000ms | ease-out |
| 页面切换 | 300ms | ease-in-out |
| 按钮反馈 | 200ms | ease |
| 加载动画 | 循环 | linear |

---

## 7. 启动页设计

### 7.1 启动流程

1. **0-500ms**：白屏
2. **500-3500ms**：墨滴晕开动画 + 音效
3. **3500ms+**：进入首页

### 7.2 墨滴动画规格

- 起始：屏幕中心 4px 黑点
- 结束：覆盖全屏的墨晕
- 颜色：`#1a1a1a` → 透明度渐变
- 缓动：ease-out

### 7.3 音效

- 类型：单声部木鱼/风铃
- 时长：约 2 秒
- 音量：轻柔（系统音量的 30%）
- 可关闭：设置中提供开关

---

## 8. 组件规范

### 8.1 卡片组件

```css
.card {
  background: transparent;
  padding: 32px;
  margin: 0 48px;
  text-align: center;
}
```

### 8.2 输入框

```css
.input {
  border: none;
  border-bottom: 1px solid var(--divider);
  background: transparent;
  padding: 16px 0;
  font-size: 16px;
  line-height: 1.6;
}

.input:focus {
  border-bottom-color: var(--ink-black);
  outline: none;
}
```

### 8.3 呼吸指示器

```css
.breath-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--warm-gray);
  animation: breathe 4s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.5); opacity: 0.8; }
}
```

---

## 9. 状态设计

### 9.1 空状态

- 无历史记录时显示："你的思想之旅从这里开始"
- 字体：14px，暖灰色
- 居中显示

### 9.2 加载状态

- 墨滴晕开动画（缩小版）
- 不出现"加载中"文字

### 9.3 错误状态

- 网络错误："网络不畅，请稍后再试"
- 按钮："重试"
- 颜色：暖灰（非红色，保持 calm）

### 9.4 成功状态

- 保存成功：轻微震动反馈
- 无文字提示（避免打扰）

---

## 10. 技术实现备注

### 10.1 微信小程序特殊处理

- 使用 `page-meta` 设置页面背景色
- 导航栏透明：`navigationStyle: custom`
- 禁用下拉刷新（与下滑手势冲突）

### 10.2 性能优化

- 字体使用 CDN 加载
- 动画使用 `transform` 和 `opacity`（GPU 加速）
- 图片懒加载

### 10.3 适配

- 基础宽度：750rpx
- 安全区适配：`env(safe-area-inset-*)`
- 深色模式：暂不支持（保持宣纸白）

---

## 11. 文件命名规范

```
miniprogram/
├── pages/
│   ├── index/           # 首页
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   └── index.js
│   ├── history/         # 历史页
│   └── profile/         # 个人中心（隐藏）
├── components/
│   ├── breath-indicator/
│   ├── ink-animation/
│   └── quote-card/
├── styles/
│   ├── variables.wxss   # CSS 变量
│   └── mixins.wxss      # 混入
└── utils/
    └── animation.js     # 动画工具
```

---

## 12. 验收标准

### 12.1 视觉验收

- [ ] 所有色值与设计稿一致（误差 < 1%）
- [ ] 字体正确加载，无闪烁
- [ ] 间距符合 4px 网格系统
- [ ] 动画流畅，无卡顿（60fps）

### 12.2 交互验收

- [ ] 手势响应灵敏（< 100ms）
- [ ] 按钮反馈即时（< 50ms）
- [ ] 转场动画完整（不中断）
- [ ] 极端情况处理正确（空状态、错误态）

### 12.3 体验验收

- [ ] 首次使用有引导（可跳过）
- [ ] 无文字遮挡、截断
- [ ] 不同尺寸手机适配良好
- [ ] 整体感觉"安静、通透、收摄心神"

---

## 附录

### A. 参考资源

- 思源宋体：https://github.com/adobe-fonts/source-han-serif
- Playfair Display：https://fonts.google.com/specimen/Playfair+Display
- OKLCH 色彩工具：https://oklch.com/

### B. 设计工具

- 设计稿：Figma（推荐）
- 原型：Principle / Framer
- 动效：Lottie

### C. 变更记录

| 版本 | 日期 | 变更 |
|------|------|------|
| v1.0 | 2026-03-26 | 初始版本，最终确定 |

---

**文档结束**

> 本文档为开发唯一依据，任何偏离需经设计顾问批准。
