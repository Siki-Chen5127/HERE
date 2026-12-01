# 参与 HERE 的开发

HERE 处理校园安全、心理支持和高敏感个人数据。提交代码、文档或界面改动时，请把“可用”与“可信任”一起考虑。

## 开始之前

- 先阅读 [README](README.md)、[系统架构](README.md#系统架构)和[安全与隐私](README.md#安全与隐私)。
- 使用虚构或脱敏数据复现问题，不在 Issue、截图、日志或测试数据中放入真实学生信息。
- 不提交 `.env`、数据库文件、上传文件、私钥、访问令牌、`node_modules` 或前端构建产物。
- 涉及权限、身份、个案可见范围、位置、AI 分享范围或审计的改动，需要在 PR 中单独说明影响。

## 分支与提交

从最新的 `main` 创建语义化分支：

```text
codex/here-<scope>-<YYYYMMDD>
feat/<scope>
fix/<scope>
docs/<scope>
```

提交信息使用 Conventional Commits：

```text
feat(workorders): support counselor referral
fix(student-web): recover sqlite startup on mobile browsers
docs(readme): add architecture and deployment guide
test(backend): cover role-scoped workorder queries
```

一个提交只解决一个清晰问题。格式化、重命名和大规模移动尽量与行为变更分开。

## 本地开发

各模块的启动方式见：

- [后端说明](backend/README.md)
- [管理端说明](pc-web/README.md)
- [学生端说明](mobile/README.md)

推荐在提交前运行与改动相关的检查：

| 模块 | 命令 |
| --- | --- |
| 后端 | `cd backend` → `python -m pytest` |
| 管理端 | `cd pc-web` → `npm run lint` → `npm run build` |
| 学生端 | `cd mobile` → `npm run compile` → `npm run lint:check` → `npm test -- --runInBand` |
| 文档 | 检查相对链接、图片路径、表格与代码块 |

构建成功不等于真机、地图、短信、邮件或生产网络已经验证。PR 中应写明实际执行过的命令和仍未验证的范围。

## 编码约定

- 保持现有技术栈、目录结构和命名风格，不做与目标无关的重构。
- 前后端共享的接口变更新增或修改时，同时更新调用方、测试与文档。
- 权限判断必须落在后端，不能只依赖隐藏菜单或按钮。
- 错误提示应说明下一步，但不得泄露内部路径、令牌、数据库信息或个案内容。
- 学生数据的默认分享范围应最小化，并分别取得明确同意。
- 界面改动应检查键盘操作、焦点、对比度、缩放和减少动效设置。
- 新增依赖前说明用途、许可证和维护状态。

## Pull Request

PR 应包含：

1. 变更目的和受影响角色。
2. 实际执行的验证命令与结果。
3. 界面改动的前后截图或录屏。
4. 数据、权限、隐私和部署影响。
5. 未完成项、已知风险与回滚方式。

不要在验证失败时把检查项留空或写成“应该可以”。评审更关心真实边界，而不是表面上的全绿。

## 报告问题

- 功能缺陷和产品建议使用 Issue 模板。
- 安全漏洞不要公开提交，按照 [SECURITY.md](SECURITY.md) 私密报告。
- 讨论行为问题时遵循 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 许可证

仓库目前尚未声明统一的 `LICENSE`。在许可证明确之前，外部贡献不代表自动获得再分发或商业使用授权。
