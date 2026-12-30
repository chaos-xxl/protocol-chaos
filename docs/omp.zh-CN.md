# Protocol Chaos 参与 Open Memory Protocol 的工作

[返回协议首页](README.zh-CN.md) · [English](omp.md) · [实现报告](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/discussions/133)

**核对日期为 2026 年 12 月 30 日。** Protocol Chaos 有自己的 [0.3 草案](../PROTOCOL.md)、实现和一致性测试。我们在 Open Memory Protocol（OMP）做了运行时评审、测量和提案。下面分别列出已合入的文字、实测的边界和仍在讨论的改动。

## 新会话开始时，能带上多少记忆？

Siva Ragavan 撰写的 [#117](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117) 于 12 月 29 日合并，在[运行时 0.1 提案](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L493-L508)中加入可选的 `prime`。第一次回答前，助手的运行环境可以向记忆系统索取一小份起步信息。

- [我们的评审](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#pullrequestreview-6343279275)提出两个实际问题。[作者确认采纳了两处修改](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7790947882)。清空或压缩上下文后可以再次调用 `prime`。预算按返回的标题和正文计算 Unicode 码点，渲染时加上的格式不计入。
- [原提案的署名说明](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117)把预算和**省略条数**的建议归给 @arvindram27 和 @chaos-xxl。有了省略条数，调用方才知道短清单是因为库里事情少，还是长度受限。
- [R-9](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L657) 引用了[我们的测量](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7793602182)。草案**没有规定默认值、下限或上限**。4,000 个码点是本组实验的参考值。[原生会话钩子](../server/hook.mjs)的预算还包括说明文字和编号，口径不同。

| 完整装下在列标题和一行近况的库 | 3,000 码点 | 4,000 码点 |
| --- | ---: | ---: |
| #117 已报告的 16 个模拟库和 8 个虚构库 | 19 / 24 | 23 / 24 |
| 本仓可以复算的 8 个公开虚构库 | 3 / 8 | 7 / 8 |

标题多数是中文。这个实验只回答能装下多少内容，无法推断召回质量或节省了多少 token。[后续补测](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7838408297)里有一组虚构记录的英文翻译，真实英语用户的情况仍需另外测量。

### 复算公开样本

在仓库根目录用 Node.js 20 或更新版本执行下面的命令。无需安装依赖，也无需任何账号。

~~~sh
node examples/prime-budget.mjs
~~~

[脚本](../examples/prime-budget.mjs)用[原生会话概览](../server/overview.mjs)从[保留的八组样本](../fangcun/user/examples/)中选出在列记录，分别计算标题和一行近况的码点。搁置的事情只算数量，不在清单里。最大一组用了 4,004 个码点。另 16 个[模拟评测库](../eval/matters/README.md)没有随仓发布。

## 从实现中提出的两个问题

| 问题 | 原生依据 | OMP 进度 |
| --- | --- | --- |
| 两个助手同时改一件事，能否拒绝旧版本写入？ | [上游引用的固定版本测试](https://github.com/chaos-xxl/protocol-chaos/blob/cfdb37265b0f5a168011c1f1c17437c4acd9dd0a/conformance/tests/core.mjs#L402-L415)验证过期写入被拒绝且不增加原话。[双客户端示例](../examples/reschedule.mjs)可复验。 | [PC-2，#139](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/issues/139) 建议保留默认分支行为，允许实现声明拒绝冲突，并说明原子检查覆盖哪些写入者。[作者汇总与锁测试的边界](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/issues/139#issuecomment-8208630071)。讨论中。 |
| 助手是在逐字引用用户，还是按用户要求组织语言？ | [Account](../PROTOCOL.md#44-accounts) 保留来源文字，[Revision](../PROTOCOL.md#48-revisions) 把修改和证据关联起来。 | [PC-5，#149](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/issues/149) 建议允许调用方用 `verbatim` 标注某一版的整段正文是逐字引用。声明本身不能证明作者身份，也不增加授权。讨论中。 |

[贡献提案 #94](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/94) 和[实验性登记 #3](https://github.com/The-AI-Disclosures-Project/omp-implementations/pull/3) 都在等待处理，登记范围见[澄清说明](https://github.com/The-AI-Disclosures-Project/omp-implementations/pull/3#issuecomment-8056052992)。[89 项测试](../conformance/README.md)只验证 Protocol Chaos 自身。项目没有宣称获得 OMP 认证，实验适配器未包含在此版本中。

在装有 Python 3 的 POSIX 系统上，分别对 Node 和 Python 临时库运行一致性与往返测试。

~~~sh
npm ci --ignore-scripts
npm run test:conformance
node conformance/run.mjs --stdio "python3 implementations/python/server.py --data {tmp}" --levels core,entities,authorization,trace,tasks,search,sync,undo
node --test server/test/portability.test.mjs
~~~
