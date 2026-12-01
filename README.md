<p align="center">
  <img src="docs/assets/screenshots/landing-hero.png" alt="HERE 项目落地页" width="100%" />
</p>

<h1 align="center">HERE｜让每一次表达，都有人接住</h1>

<p align="center">
  面向高校学生与校园工作人员的校园安全、心理支持与协同处置平台
</p>

<p align="center">
  <a href="https://43.160.252.245/personal-safety-check-in/"><strong>项目落地页</strong></a>
  ·
  <a href="https://43.160.252.245/personal-safety-check-in/student/"><strong>学生端</strong></a>
  ·
  <a href="https://43.160.252.245/personal-safety-check-in/admin/"><strong>管理端</strong></a>
  ·
  <a href="#系统架构"><strong>系统架构</strong></a>
</p>

<p align="center">
  <img alt="Expo" src="https://img.shields.io/badge/Expo-54-171A1C?style=flat-square&logo=expo&logoColor=white" />
  <img alt="React Native" src="https://img.shields.io/badge/React_Native-0.81-20232A?style=flat-square&logo=react&logoColor=61DAFB" />
  <img alt="React" src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" />
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-0.116-173B2C?style=flat-square&logo=fastapi&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-244A38?style=flat-square&logo=typescript&logoColor=white" />
</p>

HERE 把学生的一次状态记录、一段对话、一条求助，与校园工作人员的受理、转介、跟进和回看放进同一条照护链路。学生端负责表达，管理端负责接住；两个入口共享同一套后端、数据规则和权限边界，但看到的内容不同。

项目当前处于**公开演示与持续迭代阶段**。它已经具备完整的前后端结构、四类工作人员工作台、求助闭环、知识资料工作流和可部署的 Web 版本，同时保留移动端与原生能力。仓库中的功能状态以源码和实际验证记录为准，未完成的边界会在[已知限制](#已知限制与后续计划)中明确说明。

> 如果你只想快速查看成果，可以直接打开[项目落地页](https://43.160.252.245/personal-safety-check-in/)，再从入口进入学生端或管理端。

## 在线体验

| 入口 | 面向对象 | 体验内容 | 地址 |
| --- | --- | --- | --- |
| 项目落地页 | 评审、教师、合作方 | 产品叙事、协同闭环、能力与角色说明 | [打开落地页](https://43.160.252.245/personal-safety-check-in/) |
| 学生端 | 学生 | 状态记录、暖心对话、主动求助、进度回看、预约与周报 | [打开学生端](https://43.160.252.245/personal-safety-check-in/student/) |
| 管理端 | 校园工作人员 | 四类身份工作台、工单、转介、档案、知识与审计 | [打开管理端](https://43.160.252.245/personal-safety-check-in/admin/) |
| API 健康检查 | 开发与运维 | 服务状态、运行环境与数据存储类型 | [查看健康状态](https://43.160.252.245/personal-safety-check-in/api/v1/health) |

线上地址保持无额外查询参数，便于直接分享、扫码和写入比赛或项目展示材料。

## 为什么是 HERE

心理支持最难的部分，往往发生在“开口”与“有人回应”之间。

- 学生可能不知道怎么描述，也不确定说出去之后会发生什么。
- 辅导员需要足够的信息判断下一步，但不能读取与职责无关的隐私。
- 心理咨询师只应看到被授权、被转介或由学生主动预约的个案。
- 管理者需要知道流程有没有被接住，同时不应直接翻看学生个案正文。
- 一次“提交成功”只在系统里留下记录，真正的闭环需要责任人、时间线和下一步。

HERE 将这些角色放进同一套协同网络中。学生可以决定分享什么；工作人员按照角色、学生归属和个案分配获得不同的视野；每一次状态变化都留下可回看的记录。

## 两个入口，一套协同网络

| 学生端 | 管理端 |
| --- | --- |
| 记录今天的状态 | 看见待处理的关怀与安全信号 |
| 用更低门槛的方式开始对话 | 按学院、归属和工作量接收工单 |
| 在明确同意后发出求助 | 更新学生可见的进度与下一步 |
| 回看求助是否被接住 | 转介心理咨询师，保留处置依据 |
| 自主申请心理预约 | 管理预约、个案、服务档案与权限 |
| 生成本周自我回顾 | 审核知识、管理人员账号并查看审计 |
| 使用位置、围栏与安全工具 | 在职责范围内查看学生与协同数据 |

两端不复制彼此的数据模型。学生端调用同一套 `/api/v1` 接口，管理端根据角色获得不同的查询范围；前端页面不是权限的最终边界，后端会在每次请求中校验身份、角色和数据归属。

## 一次表达，怎样走到闭环

| 阶段 | 学生端发生什么 | 管理端发生什么 | 留下的结果 |
| --- | --- | --- | --- |
| 1. 表达 | 选择状态、写日记、开始对话，或在确认后提交关怀请求 | 不主动读取日记、心情或 AI 对话 | 学生主动提交的内容与同意记录 |
| 2. 受理 | 看到请求已提交并进入“我的求助” | 系统按学院与工作量分配辅导员，生成预警与工单 | 工单编号、来源、优先级、负责人 |
| 3. 跟进 | 看到公开的处理进度和下一步 | 辅导员接收、联系、记录或填写学生可见说明 | 可回看的时间线与干预记录 |
| 4. 转介 | 看到已转介状态，不会被展示咨询师的内部备注 | 辅导员选择咨询师、填写转介依据；咨询师处理授权个案 | 转介记录、预约状态与处置结果 |
| 5. 回看 | 学生回看已经完成或进行中的支持 | 咨询师完成处置后进入授权档案，敏感操作进入审计日志 | 可追溯的闭环与历史档案 |

“本机已保存”与“工作人员已收到”在界面上是两个不同状态。网络不可用时，学生端会保留待发送队列，但本地入队不会被描述成已经送达。

## 核心能力

### 学生支持

- **每日状态**：用低负担的三档状态记录当天感受，按账号和本地日期回读。
- **暖心对话**：由后端调用模型服务，支持多轮对话、失败提示与本机历史记录。
- **本机日记**：长文本日记只保存在当前设备，不会自动进入 AI 对话或发送给辅导员。
- **主动求助**：学生确认分享范围后提交文字，系统创建关怀请求、预警和后续工单。
- **求助进度**：学生查看“已分配、已收到、已有跟进、已完成”等公开节点。
- **心理预约**：支持自主预约或被转介后的预约意向，展示可预约时段与确认状态。
- **近况与休息**：近况问卷、一分钟休息提示和由学生自行解释的夜间记录。
- **一周回顾**：学生主动确认后，将本周自述信息发送给 AI 生成回顾；结果仅保存在本机。
- **校园安全工具**：高德地图、位置记录、校园边界、轨迹、报平安与紧急求助入口。

### 工作人员协同

- **辅导员**：负责学生、预警工单、干预档案与工作资料。
- **心理咨询师**：处理授权个案、转介工单、心理预约与服务档案。
- **心理中心负责人**：查看中心概览、审核心理专业资料、发布知识。
- **系统管理员**：管理工作人员入驻、账号、审核范围、知识库与审计日志。
- **咨询督导**：角色和权限模型已预留，当前版本未开放独立工作台。

### 信任与安全设计

- 学生与工作人员使用分离的认证入口和访问令牌。
- 密码使用 `scrypt` 哈希；令牌使用 JWT，并包含账号版本，可在密码变化后统一失效。
- 后端按角色、学生归属、个案分配和审核范围过滤数据。
- 系统管理员可以维护账号和审计，但不读取学生个案正文。
- 学生对主动求助、预约和周报分别作出分享确认；不同数据不会被默认打包上传。
- 身份证明只保存不可逆摘要和末四位，不保存明文。
- 知识资料、账号状态和关键业务操作写入审计日志。

## 角色与权限边界

| 角色 | 可以做什么 | 数据边界 |
| --- | --- | --- |
| 学生 | 记录状态、对话、写日记、主动求助、预约、回看进度 | 仅自己的账号与主动提交内容 |
| 高校辅导员 | 查看负责学生、接收工单、更新进度、转介、查看干预档案 | 仅被分配到本人或本人负责的学生 |
| 心理咨询师 | 查看授权个案、接受转介、管理预约、完成服务记录 | 仅分配给本人的个案和预约 |
| 心理中心负责人 | 审核心理专业资料、发布知识、查看中心运行概览 | 默认仅心理专业审核范围，不读取学生个案正文 |
| 系统管理员 | 审核工作人员入驻、管理账号、知识库与审计日志 | 账号与系统治理范围，不读取学生个案正文 |
| 心理咨询督导 | 权限模型中的扩展角色 | 当前版本未开放独立工作台 |

完整的工作人员入驻流程：

```text
自主注册账号
  → 补充手机号、机构、部门、工号、身份证明
  → 管理员审核通过 / 退回补充 / 拒绝
  → 审核通过后进入对应工作台
```

## 产品界面

<table>
  <tr>
    <td width="50%">
      <img src="docs/assets/screenshots/student-home.png" alt="学生端首页，手机与网页双视口" width="100%" />
      <p align="center"><sub>学生端：手机与网页共享同一套状态与操作</sub></p>
    </td>
    <td width="50%">
      <img src="docs/assets/screenshots/admin-login.png" alt="HERE 管理端工作人员登录" width="100%" />
      <p align="center"><sub>管理端：四类身份点击自动填充，进入各自工作台</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/assets/screenshots/admin-dashboard.png" alt="HERE 辅导员工作概览" width="100%" />
      <p align="center"><sub>辅导员工作概览：负责学生、预警与待办</sub></p>
    </td>
    <td width="50%">
      <img src="docs/assets/screenshots/admin-workorders.png" alt="HERE 管理端工单与转介" width="100%" />
      <p align="center"><sub>工单与转介：处理依据、进度与下一步可见</sub></p>
    </td>
  </tr>
</table>

## 系统架构

<p align="center">
  <a href="docs/assets/here-architecture.svg">
    <img src="docs/assets/here-architecture.png" alt="HERE 系统架构图" width="100%" />
  </a>
</p>

<p align="center">
  <sub>点击图片可查看可缩放的 SVG 原图</sub>
</p>

| 层次 | 组成 | 责任 |
| --- | --- | --- |
| 学生端 | Expo、React Native、React Native Web、TypeScript | 学生表达、记录、求助、预约与安全工具 |
| 管理端 | React 19、Vite、Tailwind CSS、Chart.js | 四类工作人员工作台与协同处置界面 |
| API 层 | FastAPI、Pydantic、PyJWT | 认证、授权、业务规则、审计与外部服务编排 |
| 数据层 | SQLAlchemy、Alembic、SQLite / SQL Server | 业务数据、文件元数据、审计和迁移 |
| 外部服务 | DeepSeek、高德地图、SMTP | AI 对话与回顾、地图与逆地理编码、密码重置邮件 |
| 运行环境 | Nginx、Uvicorn、systemd、HTTPS | 同源静态资源、反向代理、进程托管与证书 |

### 数据流

```mermaid
sequenceDiagram
    autonumber
    participant S as 学生端
    participant API as FastAPI / API v1
    participant DB as 业务数据库
    participant C as 辅导员工作台
    participant P as 咨询师工作台

    S->>API: 学生确认后提交关怀请求
    API->>DB: 创建预警、工单与审计记录
    API->>C: 按学院与工作量分配辅导员
    C->>API: 接收工单、更新学生可见进度
    C->>API: 转介心理咨询师并记录依据
    API->>P: 进入咨询师的授权个案范围
    P->>API: 完成预约、服务与处置记录
    API->>DB: 更新闭环、档案和审计
    S->>API: 回看公开的求助进度
```

### 关键边界

- **共享后端，不同视野**：学生端和管理端使用同一套 API，但登录主体、角色与查询范围不同。
- **前端不是权限边界**：隐藏按钮不能替代后端鉴权；每个个案接口都会再次校验归属与角色。
- **设备缓存不是唯一事实**：移动端 SQLite/MMKV 负责缓存、本地日记和待发送队列，业务状态以服务端记录为准。
- **外部服务不直连客户端**：DeepSeek 密钥只保存在后端；高德 Web 服务与安全密钥由服务端或同域代理处理。
- **演示环境与生产配置分离**：生产环境要求强 JWT 密钥、关闭开发引导管理员，并使用显式数据库迁移。

## 技术栈

| 模块 | 技术 |
| --- | --- |
| 学生端框架 | Expo 54、React Native 0.81、React 19、TypeScript |
| 学生端导航 | React Navigation |
| 学生端本地数据 | Expo SQLite、React Native MMKV |
| 学生端地图 | `react-native-amap3d`、高德 JS API、Web Geolocation |
| 学生端交互 | Reanimated、Gesture Handler、Linear Gradient |
| 管理端框架 | React 19、Vite 7、Tailwind CSS 3 |
| 管理端可视化 | Chart.js、React Chart.js 2、Lucide React |
| 后端框架 | FastAPI 0.116、Uvicorn |
| 数据访问与迁移 | SQLAlchemy 2、Alembic |
| 认证与安全 | PyJWT、`scrypt`、角色依赖注入 |
| 外部服务 | DeepSeek API、高德开放平台、SMTP |
| 部署 | Nginx、Uvicorn、systemd、HTTPS |
| 质量检查 | TypeScript、ESLint、Jest、Pytest |

## API 概览

API 默认基址为 `/api/v1`，本地打开 `http://127.0.0.1:8000/docs` 查看 OpenAPI 文档。

| 领域 | 主要路径 | 说明 |
| --- | --- | --- |
| 系统 | `/health` | 服务、环境与数据库健康状态 |
| 认证 | `/auth/staff/*`、`/auth/mobile/*` | 工作人员与学生分离的注册、登录、改密与重置 |
| 学生 | `/mobile/*` | 资料、AI 对话、周报、位置事件、求助与预约 |
| 工单 | `/workorders/*` | 汇总、列表、接收、更新进度、转介与闭环 |
| 人员 | `/staff/*`、`/admin/staff*` | 人员档案、入驻申请、账号启停与审核范围 |
| 知识 | `/knowledge/*` | 投稿、审核、发布、归档、文件与图谱状态 |
| 校园 | `/amap/*` | 校园上下文、校园边界与位置辅助 |
| 审计 | `/audit-logs` | 账号与业务关键操作的审计查询 |

## 仓库结构

```text
HERE/
├─ mobile/                        学生端
│  ├─ app/
│  │  ├─ components/              通用组件与关怀、预约、周报模块
│  │  ├─ context/                 登录态与应用上下文
│  │  ├─ navigators/              登录、底部导航与业务路由
│  │  ├─ screens/                 首页、对话、求助、预约、安全与设置
│  │  ├─ services/                API、SQLite、位置、预警同步
│  │  └─ theme/                   字体、色彩、间距与动效
│  ├─ android/                    Android 原生工程
│  ├─ assets/                     图片、图标与启动资源
│  └─ scripts/                    Web 导出与 Android 构建辅助
├─ pc-web/                        工作人员管理端
│  ├─ src/components/             工作台外壳与通用组件
│  ├─ src/pages/                  四类角色页面
│  ├─ src/config/                 角色与平台配置
│  └─ src/services/               API 与实时位置服务
├─ backend/                       FastAPI 后端
│  ├─ app/
│  │  ├─ routers/                 认证、学生、工单、知识与校园接口
│  │  ├─ models.py                数据模型
│  │  ├─ dependencies.py          身份与角色授权
│  │  └─ deepseek_service.py      AI 服务编排
│  ├─ migrations/                 Alembic 数据库迁移
│  ├─ scripts/                    建库、演示数据与迁移脚本
│  └─ tests/                      后端 API 测试
├─ docs/                          产品、部署与架构资料
│  └─ assets/                     README 架构图与界面截图
├─ deliverables/                  展示资产与前端设计档案
│  ├─ competition-entry-v3/       QoderSites 落地页入口版本
│  └─ frontend-previews/          v1–v20 前端快照与索引
└─ README.md
```

## 快速开始

### 环境要求

- Node.js 20 或更高版本，npm
- Python 3.11 或更高版本
- Windows、macOS 或 Linux
- 可选：SQL Server 与 ODBC Driver 17
- 可选：Android SDK、JDK 17 与真机，用于原生学生端
- 可选的 DeepSeek、高德与 SMTP 凭据

> 本仓库包含移动端原生依赖，完整移动端体验不能只用 Expo Go 运行；Web 学生端可直接构建与部署。

### 1. 克隆仓库

```bash
git clone https://github.com/Siki-Chen5127/HERE.git
cd HERE
```

### 2. 启动后端

Windows PowerShell：

```powershell
Set-Location backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python main.py
```

macOS / Linux：

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
python main.py
```

默认开发配置使用 SQLite，并自动创建开发所需表结构：

- API：`http://127.0.0.1:8000`
- OpenAPI：`http://127.0.0.1:8000/docs`
- 健康检查：`http://127.0.0.1:8000/api/v1/health`

使用 SQL Server 时，编辑 `backend/.env` 中的 `HERE_DATABASE_URL`，关闭 `HERE_AUTO_CREATE_SCHEMA`，然后执行：

```bash
python -m alembic upgrade head
```

### 3. 启动管理端

```bash
cd pc-web
npm ci
cp .env.example .env.local
npm run dev
```

Windows PowerShell 可将 `cp` 替换为：

```powershell
Copy-Item .env.example .env.local
```

`pc-web/.env.local` 中的 `VITE_API_URL` 应指向后端 API，例如：

```dotenv
VITE_API_URL=http://127.0.0.1:8000/api/v1
```

### 4. 启动学生端

网页开发模式：

```bash
cd mobile
npm ci
cp .env.example .env.local
npm run web
```

构建学生端网页产物：

```bash
npm run bundle:web
```

输出目录为 `mobile/dist/`。部署 Web 学生端时，服务器需要为 HTML 和资源返回以下响应头，以启用 SQLite 所需的跨源隔离：

```nginx
add_header Cross-Origin-Opener-Policy "same-origin" always;
add_header Cross-Origin-Embedder-Policy "require-corp" always;
```

Android 真机开发：

```bash
adb reverse tcp:8000 tcp:8000
npm run android
```

## 环境变量

每个子项目都提供 `.env.example`。真实密钥、数据库密码和邮箱授权码不要提交到仓库。

### 后端

| 变量 | 用途 | 生产要求 |
| --- | --- | --- |
| `HERE_ENVIRONMENT` | `development` / `production` | 生产必须设为 `production` |
| `HERE_DATABASE_URL` | SQLite 或 SQL Server 连接 | 使用持久化存储与显式迁移 |
| `HERE_JWT_SECRET` | JWT 签名密钥 | 至少 32 位随机值 |
| `HERE_CORS_ORIGINS` | 允许的前端来源 | 仅填写正式域名 |
| `HERE_AUTO_CREATE_SCHEMA` | 自动建表 | 生产设为 `false` |
| `HERE_BOOTSTRAP_ADMIN` | 开发管理员引导 | 生产设为 `false` |
| `HERE_DEEPSEEK_API_KEY` | AI 对话与周报 | 只保存在服务端 |
| `HERE_AMAP_WEB_KEY` | 高德 Web 服务 | 只保存在服务端 |
| `HERE_SMTP_*` | 密码重置邮件 | 使用受控邮箱与授权码 |
| `HERE_UPLOAD_DIR` | 知识文件与证明文件目录 | 使用持久化、可备份目录 |

### 管理端

| 变量 | 用途 |
| --- | --- |
| `VITE_API_URL` | 后端 API 基址，例如 `/personal-safety-check-in/api/v1` |

### 学生端

| 变量 | 用途 |
| --- | --- |
| `EXPO_PUBLIC_HERE_API_URL` | 学生端调用的后端 API 基址 |
| `EXPO_PUBLIC_AMAP_ANDROID_KEY` | Android 高德 SDK Key |
| `EXPO_PUBLIC_AMAP_JS_KEY` | Web 高德 JS API Key |
| `EXPO_PUBLIC_AMAP_WEB_KEY` | 高德 Web 服务 Key |
| `EXPO_PUBLIC_AMAP_SERVICE_HOST` | 生产环境同域地图代理地址，可选 |

以 `EXPO_PUBLIC_` 开头的变量会进入客户端构建产物，只应放置允许公开的配置。DeepSeek、SMTP 和高德安全密钥必须留在服务器端。

## 构建

### 管理端

```bash
cd pc-web
npm run lint
npm run build
```

生产静态文件输出到 `pc-web/dist/`。

### 学生端 Web

```bash
cd mobile
npm run compile
npm run lint:check
npm run bundle:web
```

生产静态文件输出到 `mobile/dist/`。

### 后端

```bash
cd backend
python -m pytest
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

## 部署

当前公网演示使用同一台 HTTPS 服务器，按路径隔离 HERE 与已有站点：

```text
https://43.160.252.245/personal-safety-check-in/          项目落地页
https://43.160.252.245/personal-safety-check-in/student/  学生端
https://43.160.252.245/personal-safety-check-in/admin/    管理端
https://43.160.252.245/personal-safety-check-in/api/v1/   API
```

推荐的部署结构：

```text
Nginx (HTTPS)
├─ /personal-safety-check-in/             → 落地页静态文件
├─ /personal-safety-check-in/student/     → 学生端静态文件
├─ /personal-safety-check-in/admin/       → 管理端静态文件
├─ /personal-safety-check-in/api/v1/      → Uvicorn / FastAPI
└─ /_AMapService/                         → 高德安全密钥代理（如启用）
```

部署检查：

- 三个前端入口和 API 健康检查均返回成功。
- 学生端 HTML 返回 COOP/COEP，且 `crossOriginIsolated === true`。
- 生产学生端包包含同域 API 地址，不包含 `127.0.0.1` 或开发内网地址。
- 管理端生产包使用 `/personal-safety-check-in/api/v1`。
- API 只由反向代理暴露必要路径，DeepSeek、SMTP 与高德安全密钥不进入前端。
- 数据库、上传目录和 JWT 密钥位于持久化目录并有备份。
- 入口 HTML 与 API 响应带有合适的缓存策略，避免发布后继续加载旧版本。
- 已有站点根路径 `location /` 不被 HERE 配置覆盖。

更完整的本地部署与历史故障记录见 [`docs/deployment-log-2026-11-20-to-23.md`](docs/deployment-log-2026-11-20-to-23.md)。

## 前端设计档案

仓库保留了从原版构建到当前发布候选的 20 个前端快照，目录采用“版本号 + 时间戳 + 语义名称”，替代容易混淆的 `v1`、`v2` 编号。

| 阶段 | 目录示例 | 关键变化 |
| --- | --- | --- |
| v1–v4 | `v1-20261123-000143-original-build` | 原版、响应式、完整界面与桌面工作流 |
| v5–v7 | `v6-20261128-180558-dual-viewport-sync` | 生产构建、双视口同步与设备视口 |
| v8–v12 | `v10-20261130-184808-forest-green` | 独立演示、暖棕到森林绿、紧凑头部与地图 |
| v13–v18 | `v18-20261201-092857-vertical-centering` | 设备材质、实时校园识别、字体与视口居中 |
| v19–v20 | `v20-20261201-110858-release-candidate` | 校园完整边界识别与线上发布候选 |

完整索引、语义说明与本地预览方式见 [`deliverables/frontend-previews/README.md`](deliverables/frontend-previews/README.md)。

## 演示账号

管理端登录页提供“不同管理身份账号（点击自动填写账号密码）”，可直接切换到对应工作台。以下账号仅用于公开演示，不得用于真实校园数据，也不得复用到生产环境。

| 身份 | 邮箱 | 演示密码 |
| --- | --- | --- |
| 高校辅导员 | `wuzetian@qq.com` | `Counselor123!` |
| 心理咨询师 | `psychologist@here-demo.invalid` | `Psychologist123!` |
| 心理中心负责人 | `director@here-demo.invalid` | `Director123!` |
| 系统管理员 | `admin@here-demo.invalid` | `ChangeMe123!` |

学生端请在登录页注册或使用已有学生账号。展示真实项目时，应替换全部演示账号、清理测试数据并关闭开发引导账号。

## 安全与隐私

HERE 处理的是高敏感场景，安全边界是产品的一部分。

- **知情选择**：主动求助、心理预约和 AI 周报分别确认分享范围，不把日记、聊天、心情和位置默认打包发送。
- **最小可见**：工作人员仅获取角色、学生归属、转介或预约所必需的个案信息。
- **分层认证**：学生与工作人员使用不同的登录接口和主体类型；工作人员密码变更会让旧令牌失效。
- **审计可追**：账号、知识和工单关键操作写入审计日志；管理员可以治理系统，但不默认读取个案正文。
- **密钥不进客户端**：模型、邮件与地图服务密钥由后端或同域代理持有。
- **本地与远端分层**：设备端记录、待发送队列与服务端事实分别展示，避免误认为消息已经送达。
- **AI 边界**：AI 用于辅助表达、整理和回顾，不提供诊断，也不替代专业心理服务、人工判断或紧急救援。

如有现实危险，请立即联系身边可信任人员、学校保卫部门或当地紧急服务（中国大陆：`110` / `120`）。本项目不承诺自动识别危机或自动完成救援。

安全问题请通过私密渠道报告，不要公开提交真实学生数据、令牌或可利用细节。

## 测试与质量

```bash
# 后端
cd backend
python -m pytest

# 管理端
cd pc-web
npm run lint
npm run build

# 学生端
cd mobile
npm run compile
npm run lint:check
npm test -- --runInBand
```

当前仓库尚未配置持续集成流水线。提交 PR 前应在本地执行与改动范围对应的检查，并在 PR 中记录实际结果、截图和未验证项。构建成功不等于真机、地图、短信或生产网络已完成验证。

## 已知限制与后续计划

- 心理督导角色已有权限模型，独立工作台尚未开放。
- 知识图谱目前记录真实处理队列与状态，尚未接入完整的文档解析、节点生成与 GraphRAG 服务。
- AI 对话与安全预警使用不同接口；系统不会宣称已经自动完成“高危意图识别 → 转介”。
- Web SQLite 在浏览器文件访问受限时会回退到临时内存存储，并提示当前标签页内有效。
- 短信报平安依赖设备系统短信应用，打开草稿不代表短信已经发送。
- 跌倒检测、失联演练等硬件或模拟能力仍需真机、设备和实际场景验收。
- 生产化还需要刷新令牌、登录限流、监控告警、备份演练和完整的并发承载测试。

下一阶段优先事项：

1. 建立 CI，覆盖后端测试、管理端构建、学生端类型检查与文档链接。
2. 完善预约、督导、通知和知识图谱的真实业务流程。
3. 接入可观测性、登录限流、备份恢复与安全审计告警。
4. 完成移动端真机、无障碍和生产弱网场景验收。

## 参与贡献

1. 从 `main` 创建语义化分支，例如 `codex/here-doc-refresh-20261201`。
2. 使用 Conventional Commits 提交，例如 `docs(readme): add architecture and deployment guide`。
3. 提交前运行相关检查，不在仓库中提交 `.env`、数据库、密钥、`node_modules`、构建产物或真实学生数据。
4. 通过 Pull Request 合并，描述变更范围、验证结果、截图和隐私影响。

详细流程见 [`CONTRIBUTING.md`](CONTRIBUTING.md)，安全问题处理方式见 [`SECURITY.md`](SECURITY.md)，协作行为遵循 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)。无障碍现状与报告方式见 [`ACCESSIBILITY.md`](ACCESSIBILITY.md)。

## 第三方资源与许可

项目使用了 Expo、React Native、React、FastAPI、SQLAlchemy、高德开放平台和 DeepSeek 等第三方组件或服务，其各自许可以对应项目与平台条款为准。界面原型基于 Ignite 工程结构演进，前端设计档案中保留的第三方设备样式来源见各快照目录的 `NOTICE.md`。

本仓库当前尚未声明统一的 `LICENSE`。在明确选择开源许可证之前，默认保留全部权利；对外复用前请先与项目作者确认。

---

<p align="center">
  <strong>HERE</strong> · 让一次表达被看见，让一次回应有下一步
</p>
