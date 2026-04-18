# 修改日志 · Change Log

> 按用户规则：每次修改都在本文件顶部追加一条记录（最新在上）。

---

## 2026-04-18 · 部署 · Vercel CLI + GitHub 仓库

**触发**：用户请求「帮我把这这个项目帮我部署到 vercel 吧，用 vercel cli 很心动」。

### 结果
| 项 | 值 |
|----|-----|
| Vercel 生产域名 | https://crayfish-ai-camp-site.vercel.app |
| Vercel 项目名 | `crayfish-ai-camp-site`（因本地文件夹名含中文/空格，CLI 需显式合法项目名） |
| GitHub 仓库 | https://github.com/davidwuwu001/crayfish-ai-camp-site |

### 本地操作说明
- 已在项目目录执行 `vercel --prod --yes --name crayfish-ai-camp-site`，CLI 自动创建 `.vercel/` 链接并写入 `.gitignore`（不提交链接信息到仓库）。
- 项目目录内新建独立 `git` 仓库并完成首提交与 `gh repo create` 推送。

### 以后更新线上
```bash
cd "/Users/Zhuanz/Documents/project/AI 编程课程"
vercel --prod --yes
```

### 改动文件
| 文件 | 改动 |
|------|------|
| `.gitignore` | 新增（由 Vercel CLI 写入忽略 `.vercel`） |
| `log.md` | 追加本条 |
| `README.md` | 补充 Vercel 部署小节 |

---

## 2026-04-18 · v0.2.0 · 官网改版（吸收行业最佳）

**触发**：用户反馈「这个页面不太行，去学习一下 编程猫、童程童美、西瓜编程的网站风格，吸收他们的亮点」

**调研**：抓取 xiguacity.cn、codemao.com，并搜索童程童美课程体系，提炼出 9 条行业共性套路。

### 方向调整
| 维度 | v0.1 | v0.2 |
|------|------|------|
| 风格 | Editorial 杂志风 | Friendly Tech + Editorial 品质感 |
| 主色 | 小龙虾暗红 `#E8432E` | 活力橙 `#FF6B35` |
| 辅色 | 柠檬黄 + 墨绿 | 薄荷绿 `#00C896` + 阳光黄 `#FFC83D` + 紫罗兰 `#8B7FFF` |
| 底色 | 米白 + 暗黑 | 奶油白 + 深夜蓝 |
| UI | 锐角 / 直线 | 大圆角 24–32px / 贴纸感 / emoji IP |

### 新增区块（吸收行业亮点）
1. **顶部公告条** · 限时早鸟优惠（吸收三家"限时 CTA"）
2. **数据背书条** 6 个 KPI 数字（吸收西瓜"500万 / 98%"）
3. **学编程三大理由** 三色卡片（吸收西瓜"为什么学编程"）
4. **三门课课程产品卡** 按 Level 1–3 分（吸收西瓜图形化/Python/C++ 分层）
5. **学员作品秀** 6 个真实项目（三家全有，家长决策关键）
6. **创始人聚焦卡** + 师资 4 人（吸收西瓜·肖恩老师"个人故事"）
7. **家长 & 学员说** 深蓝背景证言墙（标配证言区）
8. **荣誉 & 合作 Logos 墙**（吸收童程童美的合作背书）
9. **悬浮 FAB** 常驻右下"🎁 免费试听"（吸收三家浮窗客服）
10. **CTA 大 Banner** 橙色渐变 + 留资表单（强化转化漏斗）

### 保留差异化
- 政策对齐（4 份国家文件）仍置于顶部 ticker + 独立 safety 区
- "S1–S6 安全合规六条"全量保留（这是抄不走的教研感）
- 7 天课表示例保留，调整为更清晰的表格样式

### 改动文件
| 文件 | 改动类型 | 备注 |
|------|---------|------|
| `index.html` | 重写 | 从 11 个区块 → 15 个区块（含顶部公告条、FAB） |
| `assets/styles.css` | 重写 | 全新 palette + 所有新区块样式 + 更彻底的响应式 |
| `assets/script.js` | 小改 | 移动端菜单 class `is-menu-open` → `is-open`，提示色同步新 palette |
| `log.md` | 追加 | 本条变更记录 |

### 响应式断点（保持）
1080 / 860 / 620 / 420 px 四档。hero 右侧卡片组在窄屏压缩居中。

### 待办（下一步可做）
- [ ] 学员作品 emoji 占位 → 真实课堂照片 / 作品截图
- [ ] 荣誉合作方占位 → 真实合作伙伴（获授权后）
- [ ] 接入真实留资后端（飞书多维表 / Formspree）
- [ ] 首次推送到 GitHub 仓库

---

## 2026-04-18 · v0.1.0 · 官网首版

**触发**：用户指令 `/frontend-design`「根据上面的调研帮我做一个官网，模仿行业最佳案例的页面风格功能交互等等，要有响应式交互」

**范围**：项目从零搭建，**新增 4 个文件**。

### 新增文件

| 文件 | 说明 |
|------|------|
| `README.md` | 项目说明书（视觉方向、页面结构、运行方式、部署方式） |
| `index.html` | 官网唯一单页，含 11 个区块（Hero / Ticker / Manifesto / Camps / Curriculum / Sample / Diff / Safety / Faculty / FAQ / CTA+Footer） |
| `assets/styles.css` | 全部样式：Editorial 风格 + 响应式断点 + CSS 变量 tokens |
| `assets/script.js` | 交互：导航滚动态、移动端菜单、IntersectionObserver 入场动效、FAQ 手风琴、报名表单前端校验 |

### 设计决策（Design Rationale）

1. **视觉方向**：Editorial（杂志风）为主 + Playful 点缀
   - 家长看权威与专业 / 孩子看记忆点 → 双受众决定"专业为底色，活力作 accent"
   - 刻意回避通用 AI 紫色渐变、玻璃拟态、symmetric card grid
2. **配色**：深墨 `#0E0E10` + 米白 `#F2EBDC` + 小龙虾红 `#E8432E` + 柠黄 `#F5B841` + 墨绿 `#2F4A3A`
3. **字体**：Display 使用 Fraunces（variable: opsz + SOFT 轴），Body 用 Inter，Mono 用 JetBrains Mono
4. **排版锚点**：大号斜体数字（stage__num / sample__d）、水印大字 `FUTURE MAKERS`、wavy underline、高亮荧光笔效果、噪点叠加
5. **动效克制**：一个 load 序列（reveal + stagger）+ 一个持续的政策滚动带 + 一个 hero 小龙虾漂浮；放弃全站 hover 烟花

### 响应式断点

- `max-width: 960px`：导航收起为汉堡、三大营卡片单列、hero stats 两列
- `max-width: 820px`：curriculum stage 合并为单列、diff 合并、cta form 单列
- `max-width: 620px`：safety 卡片单列
- `max-width: 520px`：footer nav 两列

### 内容与政策对齐

页面中明确或隐式引用了以下 4 份政策文件（均来自中国政府网 / 教育部官网）：

1. 国务院《关于深入实施"人工智能+"行动的意见》（国发〔2025〕11 号）
2. 教育部《中小学人工智能通识教育指南（2025 年版）》
3. 教育部《中小学生成式人工智能使用指南（2025 年版）》
4. 教育部办公厅《关于加强中小学人工智能教育的通知》（2024.12）

### 待办

- [ ] 把占位表单对接真实后端（Formspree / 飞书多维表格）
- [ ] Hero 的 🦞 emoji 替换为插画或真实营地摄影
- [ ] 增加微信公众号 / 小程序码（家长首选渠道）
- [ ] 接入站点统计
- [ ] 推送到 GitHub 远端仓库

---
