# 线性图谱 · Linear Atlas

面向考研数学一的线性代数交互式学习网站。课程包含行列式、矩阵、向量与向量组、线性方程组、特征值与特征向量、二次型六章。

[在线演示](https://wzm-epoch.github.io/linear-atlas/)

## 本地运行

环境使用 Node.js 22.18 或更新的 LTS 版本，本次验证环境见验收记录。首次运行使用锁定依赖。

```powershell
npm ci
npm run dev
```

打开终端输出的本地地址，从首页课程地图进入六个章概览和 30 个独立节页。全站有 174 道原创练习，每节 4–8 道，题型包括单选、填空和多问解答。另有 53 道真题改写，覆盖 2007–2026 年数学一的线性代数题。填空题自动识别等值分数和有限小数，解答题提供参考答案和分步解析，供对照后自评。

「工具速查」收录六章全部 30 个考点的 66 条公式、判定和解题方法。可按章节、类型和关键词组合筛选，每条都附适用条件、操作提示和对应讲解。打印时只输出当前筛选结果。

「章末训练」支持按考点和题型筛题，真题还可按年份筛选。「错题与复习」汇集各章错题和自评为需要复习的解答题，可标记错因。订正后依次间隔 1、3、7、21 天复习，答错时从头安排。自测记录保存在当前浏览器中，旧版已保存的答案可直接读取。

三维实验位于行列式、向量和线性方程组章，展开时加载。浏览器需支持 WebGL 2 才能绘制三维图形，实验条件和数学结论可直接阅读。

```powershell
npm test
npm run build
npm run preview
```

构建结果位于 `dist/`，包含章节、小节、工具速查和错题本的静态入口，支持直接访问和刷新。GitHub Pages 会在 `main` 更新后通过 GitHub Actions 自动构建和发布。预览与开发服务如果使用不同的端口，会各自存储作答记录。

## 接手入口

- [首页设计参考与素材](docs/HOME-DESIGN.md)
- [交给 Codex 的实施方案](docs/CODEX-HANDOFF.md)
- [产品需求](docs/PRD.md)
- [数学一六章课程知识地图与范围标记](docs/CURRICULUM.md)
- [知识点教学模板](docs/LESSON-TEMPLATE.md)
- [可视化设计清单](docs/VISUALIZATIONS.md)
- [题库元数据与核验规范](docs/QUESTION-BANK.md)
- [GPT、DeepSeek 与 Codex 协作协议](docs/COLLABORATION.md)
- [MVP 里程碑与验收清单](docs/MILESTONES.md)
- [执行与验证记录](docs/VERIFICATION.md)

实现入口位于 `src/App.tsx`，章节注册在 `src/chapters/`，实验位于 `src/labs/` 与 `src/math/`，课程内容和题库在 `src/content/`。
