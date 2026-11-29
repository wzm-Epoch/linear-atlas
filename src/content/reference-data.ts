import { courseTopics, type CourseTopic } from './curriculum.ts'

export type ReferenceKind = 'formula' | 'criterion' | 'method'

type ReferenceCard = {
  id: string
  kind: ReferenceKind
  title: string
  formula: string
  condition: string
  tip: string
  keywords?: string
}

export const referenceKinds: Record<ReferenceKind, string> = {
  formula: '公式与定义',
  criterion: '判定与等价',
  method: '解题方法',
}

const tex = String.raw
const cards: Record<CourseTopic['id'], readonly ReferenceCard[]> = {
  'det-geometric-meaning': [
    { id: 'area-scale', kind: 'formula', title: '面积倍率与定向',
      formula: tex`\begin{gathered}\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc\\S'=|\det A|S\end{gathered}`,
      condition: '实二阶矩阵所表示的线性变换。', tip: '正号保持定向，负号翻转，零时图形退化、二维定向不再定义。', keywords: '几何 面积 有向面积' },
    { id: 'volume-rank', kind: 'criterion', title: '体积倍率与降维',
      formula: tex`\begin{gathered}V'=|\det A|V\\\det A=0\iff r(A)<n\end{gathered}`,
      condition: '实 n 阶方阵，V 表示 n 维体积。', tip: '行列式为零时，像空间维数为矩阵的秩。二维中像可能是直线或原点。', keywords: '体积 退化 秩' },
  ],
  'det-definition': [
    { id: 'permutation', kind: 'formula', title: '排列定义与逆序数',
      formula: tex`D=\sum_{\sigma\in S_n}(-1)^{\operatorname{inv}(\sigma)}\prod_{i=1}^n a_{i,\sigma(i)}`,
      condition: 'n 阶方阵。逆序指在排列中先出现的数比后出现的大。', tip: '每项从每行、每列各取一个元素，逆序数为奇数时该项取负号。', keywords: '全排列 逆序数 Leibniz' },
    { id: 'sarrus', kind: 'method', title: '二阶与三阶行列式快算',
      formula: tex`\begin{gathered}\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}\\=aei+bfg+cdh\\\phantom{=}-ceg-bdi-afh\end{gathered}`,
      condition: '对角线法（萨鲁斯法）只适用于三阶。二阶另用 ad−bc。', tip: '四阶及以上优先用按行列展开、消元或分块。', keywords: '对角线法 萨鲁斯 sarrus 3阶' },
  ],
  'det-properties': [
    { id: 'row-rules', kind: 'formula', title: '三类行列变换对行列式的影响',
      formula: tex`\begin{array}{l|c}R_i\leftrightarrow R_j&-D\\R_i\gets kR_i&kD\\R_i\gets R_i+kR_j&D\end{array}`,
      condition: 'i≠j，同样适用于列。数乘作为可逆初等变换时要求 k≠0。', tip: '倍加法可直接造零。某一行提出公因子时，记录行列式外的倍数。', keywords: '倍加 换行 提公因子 初等行变换' },
    { id: 'det-identities', kind: 'formula', title: '转置、数乘、乘积、逆的行列式',
      formula: tex`\begin{gathered}\det(A^\mathsf{T})=\det A\\\det(kA)=k^n\det A\\\det(AB)=\det A\det B\\\det(A^{-1})=1/\det A\end{gathered}`,
      condition: 'A、B 为同阶方阵。最后一式要求 A 可逆。', tip: '整体乘 k 等于每行都乘 k，所以是 k 的 n 次方。' },
    { id: 'det-zero', kind: 'criterion', title: '快速识别零行列式',
      formula: tex`\begin{gathered}\det A=0\iff\text{各行线性相关}\\\phantom{\det A=0}\iff\text{各列线性相关}\end{gathered}`,
      condition: '方阵。', tip: '发现零行、两行成比例或一行能由其他行线性表示时，可直接判零。', keywords: '零行 相同 成比例' },
  ],
  'det-expansion': [
    { id: 'cofactor', kind: 'formula', title: '余子式、代数余子式与按行列展开',
      formula: tex`\begin{gathered}C_{ij}=(-1)^{i+j}M_{ij}\\D=\sum_j a_{ij}C_{ij}=\sum_i a_{ij}C_{ij}\end{gathered}`,
      condition: '第一项求和固定 i（按行），第二项固定 j（按列）。Mᵢⱼ 为删去第 i 行、第 j 列后的行列式。', tip: '先选零最多的一行或列，再按棋盘符号确定正负。', keywords: '拉普拉斯 Laplace 余因子 展开式' },
    { id: 'mixed-cofactors', kind: 'formula', title: '混行或混列的代数余子式求和',
      formula: tex`\begin{gathered}\sum_j a_{ij}C_{kj}=\delta_{ik}D\\\sum_i a_{ij}C_{i\ell}=\delta_{j\ell}D\end{gathered}`,
      condition: '元素与代数余子式来自同一个方阵。δ 在两个下标相同时取 1，否则取 0。', tip: '不同的行或列相配等于形成重复行或列，所以结果为零。', keywords: '异行 异列 配对 相乘 求和' },
  ],
  'det-calculation': [
    { id: 'triangular-det', kind: 'method', title: '消元化三角形求行列式',
      formula: tex`\det U=\prod_i u_{ii}`,
      condition: 'U 为上三角或下三角方阵。', tip: '优先用倍加消元。交换记负号，若有非零倍数缩放要反算。含参主元可能为零时先分情况。', keywords: '上三角 下三角 高斯消元 主元' },
    { id: 'det-blocks', kind: 'formula', title: '分块三角行列式',
      formula: tex`\det\begin{pmatrix}B&C\\0&D\end{pmatrix}=\det B\det D`,
      condition: '对角块 B、D 都是方阵，整体为上或下分块三角形。', tip: '上式容许 B 或 D 奇异。一般四块矩阵不能直接照抄二阶行列式公式。', keywords: '块三角 分块 行列式' },
  ],
  'matrix-types': [
    { id: 'matrix-shapes', kind: 'formula', title: '矩阵尺寸、对角矩阵与三角矩阵',
      formula: tex`\begin{gathered}A\in\mathbb R^{m\times n}\\D=\operatorname{diag}(d_1,\dots,d_n)\end{gathered}`,
      condition: '相等的矩阵必须同型且对应元素相等。对角矩阵和三角矩阵均为方阵。', tip: '上三角矩阵主对角线下方为零，下三角相反。单位矩阵是所有对角元等于 1 的对角矩阵。', keywords: '常见类型 阶数 单位阵 数量阵 零矩阵' },
    { id: 'symmetry', kind: 'criterion', title: '对称、反对称与正交矩阵',
      formula: tex`\begin{gathered}A^\mathsf T=A\quad\text{（对称）}\\A^\mathsf T=-A\quad\text{（反对称）}\\Q^\mathsf TQ=I\quad\text{（正交）}\end{gathered}`,
      condition: '分别对应实对称、实反对称和实正交方阵。', tip: '反对称矩阵的对角元全为零。正交矩阵的列为规范正交组，且 Q⁻¹=Qᵀ。', keywords: '斜对称 正交 单位长度 orthogonal' },
  ],
  'matrix-operations': [
    { id: 'matrix-product', kind: 'formula', title: '矩阵乘法、元素与尺寸',
      formula: tex`\begin{gathered}A_{m\times n}B_{n\times p}=C_{m\times p}\\c_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}\end{gathered}`,
      condition: '相邻内维数相等。加减则要求矩阵同型。', tip: '算指定一列时，用左矩阵乘右矩阵的该列。AB 和 BA 即便都存在，也可能不相等。', keywords: '行乘列 加法 数乘' },
    { id: 'transpose-laws', kind: 'formula', title: '转置与矩阵幂的基本规则',
      formula: tex`\begin{gathered}(AB)^\mathsf T=B^\mathsf T A^\mathsf T\\(A+B)^\mathsf T=A^\mathsf T+B^\mathsf T\\A^0=I\end{gathered}`,
      condition: '各运算有定义。零次幂约定适用于方阵。', tip: '矩阵乘法有结合律和分配律。只有当 AB=BA 时，才可用 (A+B)²=A²+2AB+B²。', keywords: '转置 交换律 乘方 次序' },
  ],
  'matrix-inverse': [
    { id: 'inverse-criterion', kind: 'criterion', title: '方阵可逆的等价条件',
      formula: tex`\begin{gathered}A^{-1}\text{ 存在}\iff\det A\ne0\\\phantom{A^{-1}\text{ 存在}}\iff r(A)=n\\\phantom{A^{-1}\text{ 存在}}\iff\ker A=\{0\}\end{gathered}`,
      condition: 'A 为 n 阶方阵。', tip: '同样等价于列向量线性无关、每列都有主元、对任意 b 均有唯一解。', keywords: '满秩 奇异 非奇异 可逆性 invertible' },
    { id: 'adjugate-inverse', kind: 'formula', title: '伴随矩阵、二阶求逆与行列式',
      formula: tex`\begin{gathered}A^*=(C_{ij})^\mathsf T\\AA^*=A^*A=(\det A)I\\A^{-1}=\frac{A^*}{\det A}\end{gathered}`,
      condition: 'A 为方阵。最后一式要求 det A≠0。一阶伴随的空子式按 1 计。', tip: '二阶伴随可记为主对角元交换、另两个元素变号。伴随矩阵非零本身不足以判定可逆。', keywords: '求逆 伴随矩阵 adjugate' },
    { id: 'inverse-order', kind: 'formula', title: '乘积求逆、转置求逆与矩阵等式',
      formula: tex`\begin{gathered}(AB)^{-1}=B^{-1}A^{-1}\\(A^\mathsf T)^{-1}=(A^{-1})^\mathsf T\\PAQ=I\Rightarrow A=P^{-1}Q^{-1}\end{gathered}`,
      condition: '涉及求逆的矩阵均可逆，矩阵同阶。', tip: '给矩阵等式消去因子时，在同一侧乘逆。写出答案后代回原式。', keywords: '逆序 逆矩阵性质' },
    { id: 'gauss-jordan-inverse', kind: 'method', title: '增广矩阵求逆与求逆矩阵指定列',
      formula: tex`\begin{gathered}[A\mid I]\xrightarrow{\text{行变换}}[I\mid A^{-1}]\\A^{-1}e_j=x\iff Ax=e_j\end{gathered}`,
      condition: 'A 为可逆方阵。', tip: '两个块同步做行操作。只问逆矩阵的第 j 列时，直接解 Ax=eⱼ。', keywords: '高斯 若尔当 初等行变换 gauss jordan' },
  ],
  'matrix-elementary': [
    { id: 'elementary-products', kind: 'method', title: '初等矩阵左乘做行操作、右乘做列操作',
      formula: tex`\begin{gathered}E=I+k e_i e_j^\mathsf T\\EA:\ R_i\gets R_i+kR_j\\AE:\ C_j\gets C_j+kC_i\end{gathered}`,
      condition: 'i≠j，单位矩阵阶数与所操作的一侧相容。', tip: '交换和非零倍乘也可对单位矩阵做一次对应操作来构造。行列倍加的下标方向相反。', keywords: '初等变换 行变换 列变换' },
    { id: 'equivalent-matrices', kind: 'criterion', title: '矩阵等价与秩标准形',
      formula: tex`\begin{gathered}A\sim_{\rm eq}B\iff B=PAQ\\\phantom{A\sim_{\rm eq}B}\iff r(A)=r(B)\\PAQ=\begin{pmatrix}I_r&0\\0&0\end{pmatrix}\end{gathered}`,
      condition: '同型矩阵，P、Q 为合适阶数的可逆矩阵。', tip: '判断等价只需尺寸与秩。求特征值时用相似变换，求二次型惯性时用合同变换。', keywords: '矩阵等价 标准型 相似 合同 区别' },
  ],
  'matrix-rank': [
    { id: 'rank-find', kind: 'method', title: '求秩：非零子式与主元计数',
      formula: tex`\begin{gathered}r(A)=\#\text{主元}\\=\max\{k:\text{有非零 }k\text{ 阶子式}\}\end{gathered}`,
      condition: '零矩阵的秩为 0。主元数取自行阶梯形。', tip: '含参消元优先使用确定非零的主元，遇到会为零的因子时分支重新计数。', keywords: '矩阵秩 子式 含参 降秩 rank' },
    { id: 'rank-bounds', kind: 'formula', title: '秩不等式与可逆乘法',
      formula: tex`\begin{gathered}r(A+B)\le r(A)+r(B)\\r(AB)\le\min\{r(A),r(B)\}\\r(AB)\ge r(A)+r(B)-n\end{gathered}`,
      condition: '相加矩阵同型。乘积公式中 A 有 n 列、B 有 n 行。', tip: '适配的可逆矩阵左乘或右乘不改秩，转置也不改秩。AB=0 时可推出 r(A)+r(B)≤n。', keywords: 'Sylvester 秩不等式 上界 下界 西尔维斯特' },
  ],
  'matrix-blocks': [
    { id: 'block-product', kind: 'formula', title: '分块加法、乘法与转置',
      formula: tex`\begin{gathered}C_{ij}=\sum_k A_{ik}B_{kj}\\(A^\mathsf T)_{ij}=(A_{ji})^\mathsf T\end{gathered}`,
      condition: '乘法要求左矩阵列分割和右矩阵行分割逐段匹配；相加要求分割一致。', tip: '块的乘法仍不能交换。转置时既交换块的位置，也逐块转置。', keywords: '分块矩阵 分割 块运算' },
    { id: 'block-inverse', kind: 'formula', title: '块对角与分块三角矩阵求逆',
      formula: tex`\begin{gathered}M=\begin{pmatrix}B&C\\0&D\end{pmatrix}\\M^{-1}=\begin{pmatrix}B^{-1}&-B^{-1}CD^{-1}\\0&D^{-1}\end{pmatrix}\end{gathered}`,
      condition: 'B、D 是可逆方阵。C=0 时即为块对角矩阵逐块求逆。', tip: '用分块乘法检查右上块是否为零。三个因子的顺序不能交换。', keywords: '块对角 分块求逆 三角矩阵' },
  ],
  'vector-span': [
    { id: 'span-rank', kind: 'criterion', title: '能否线性表示的秩判据',
      formula: tex`\begin{gathered}A=[\alpha_1\ \cdots\ \alpha_s]\\b\in\operatorname{Col} A\iff r(A)=r([A\mid b])\end{gathered}`,
      condition: '把向量作列，b 和各列尺寸相同。', tip: '要同时求表示系数，直接消增广矩阵。有解且满列秩时，表示唯一。', keywords: '线性组合 张成 表出 线性表出 span' },
    { id: 'equal-spans', kind: 'criterion', title: '向量组等价与合并秩',
      formula: tex`\begin{gathered}\operatorname{Col} A=\operatorname{Col} B\\\iff r(A)=r(B)=r([A\ B])\end{gathered}`,
      condition: 'A、B 的列处于同一向量空间，列数可以不同。', tip: '只验 r(A)=r(B) 还不够。合并秩可以检验两组向量是否彼此可表示。', keywords: '等价向量组 互相表示 线性表示' },
  ],
  'vector-independence': [
    { id: 'independence', kind: 'criterion', title: '线性相关与线性无关的等价判据',
      formula: tex`\begin{gathered}Ac=0\text{ 仅有零解}\iff r(A)=s\\\iff \alpha_1,\dots,\alpha_s\text{ 线性无关}\end{gathered}`,
      condition: 'A 有 s 列，每列对应一个向量。若 A 恰为方阵，还可用 det A≠0。', tip: '有零向量、两向量成比例，或 Rⁿ 中向量数超过 n，均线性相关。', keywords: '相关性 线性依赖 满列秩' },
    { id: 'find-relation', kind: 'method', title: '找相关关系与表示系数',
      formula: tex`\begin{gathered}\sum_i c_i\alpha_i=0,\quad c_j\ne0\\\Rightarrow\alpha_j=-\sum_{i\ne j}(c_i/c_j)\alpha_i\end{gathered}`,
      condition: '先解齐次方程得到一组非零系数。', tip: '只能用关系中系数非零的项作为被表示的向量。含参题需保留系数为零的分支。' },
  ],
  'vector-rank': [
    { id: 'maximal-independent', kind: 'method', title: '极大无关组：取原矩阵的主元列',
      formula: tex`\begin{gathered}r=r(\alpha_1,\dots,\alpha_s)\\r=\dim\operatorname{span}\{\alpha_1,\dots,\alpha_s\}\end{gathered}`,
      condition: '向量按列排成矩阵 A。只做行变换，列的相对位置保持。', tip: '从阶梯形读主元列下标，再回到原矩阵取列。要表示其余列时，在阶梯形上求系数。', keywords: '列空间 枢轴列 极大线性无关组 pivot' },
    { id: 'rank-vector-set', kind: 'criterion', title: '向量组的秩与极大无关组的向量个数',
      formula: tex`\#\{\text{极大无关组中的向量}\}=r(A)`,
      condition: '极大无关组既线性无关，又能表示原组所有向量。', tip: '选出的向量可以不同，数量恒等于秩。加入一个向量后，秩增加至多 1。' },
  ],
  'vector-basis': [
    { id: 'basis-dimension', kind: 'criterion', title: '基、维数与坐标唯一性',
      formula: tex`\begin{gathered}x=Bc,\quad c=[x]_B\\\dim V=\#\{\text{任一组基向量}\}\end{gathered}`,
      condition: 'B 的列是 V 的一组有序基，x 属于 V。', tip: '已知维数 d 时，d 个独立向量或 d 个张成 V 的向量，都可以直接确定为一组基。', keywords: '向量空间 基底 维数 坐标' },
    { id: 'fundamental-spaces', kind: 'method', title: '求列空间、行空间和零空间的基',
      formula: tex`\begin{gathered}\dim\operatorname{Col} A=\dim\operatorname{Row} A=r\\\dim\ker A=n-r\end{gathered}`,
      condition: 'A 为 m×n 矩阵、秩为 r。', tip: '列空间取原矩阵的主元列，行空间取阶梯形中非零行，零空间由自由变量逐个赋值。', keywords: '子空间 基底 行空间 列空间 零空间' },
  ],
  'vector-change': [
    { id: 'coordinate-change', kind: 'formula', title: '过渡矩阵与坐标变换方向',
      formula: tex`\begin{gathered}B=CP\iff [x]_C=P[x]_B\\ {[x]_B=P^{-1}[x]_C}\end{gathered}`,
      condition: 'B、C 为同一空间的两组有序基。P 的第 j 列是 B 的第 j 个基向量在 C 下的坐标。', tip: '若两基矩阵都是方阵，可算 P=C⁻¹B。一般情形逐列解 Cpⱼ=bⱼ。', keywords: '基变换 换基 坐标变换 过渡矩阵 basis change' },
    { id: 'coordinate-check', kind: 'method', title: '用同一个向量核对换基',
      formula: tex`C[x]_C=B[x]_B=x`,
      condition: '两边应还原同一个向量，而过渡矩阵的列须按基向量顺序排列。', tip: '不确定方向时先从 [x]ᵦ 出发，用 B 还原 x，再用 C 解出新坐标。' },
  ],
  'vector-orthogonal': [
    { id: 'orthogonal-projection', kind: 'formula', title: '内积、投影与正交坐标',
      formula: tex`\begin{gathered}\operatorname{proj}_{u}v=\frac{v^\mathsf T u}{u^\mathsf T u}u\\x=\sum_i(q_i^\mathsf T x)q_i\end{gathered}`,
      condition: '实向量，u≠0。第二式中 qᵢ 是 x 所在空间的一组规范正交基。', tip: '正交基尚未归一化时，求坐标要除以对应基向量的模平方。', keywords: '点积 模长 正交 投影 projection' },
    { id: 'gram-schmidt', kind: 'method', title: '施密特正交规范化',
      formula: tex`\begin{gathered}w_j=v_j-\sum_{i<j}(q_i^\mathsf T v_j)q_i\\q_j=w_j/\lVert w_j\rVert\end{gathered}`,
      condition: '起始向量组线性无关，前面的 qᵢ 已归一化。', tip: '每一步减掉在已求子空间里的投影，再归一化。若得到零向量，说明该输入没有增加独立方向。', keywords: '格拉姆 Schmidt Gram 施密特' },
  ],
  'system-elimination': [
    { id: 'augmented-elimination', kind: 'method', title: '用增广矩阵和行变换求解',
      formula: tex`\begin{gathered}[A\mid b]\xrightarrow{\text{行变换}}[U\mid c]\\Ax=b\iff Ux=c\end{gathered}`,
      condition: '只对整条增广行做可逆的行操作。', tip: '先找主元并消下方元素，再回代，或继续化为行最简形。参数可能使主元为零时先分情况。', keywords: '高斯消元 阶梯形 行最简形 Gaussian RREF' },
    { id: 'contradictory-row', kind: 'criterion', title: '矛盾行与自由变量',
      formula: tex`[0\ \cdots\ 0\mid c],\quad c\ne0\ \Rightarrow\ \text{无解}`,
      condition: '判断来自同解的增广矩阵。', tip: '零行右端为零只是重复约束。若有解，每个非主元未知量可任取实数。', keywords: '主元 自由元 自由未知量' },
  ],
  'system-rank': [
    { id: 'solution-count', kind: 'criterion', title: '秩判据：无解、唯一解与无穷多解',
      formula: tex`\begin{array}{l}r(A)<r([A\mid b])\Rightarrow\text{无解}\\r(A)=r([A\mid b])=n\Rightarrow\text{唯一解}\\r(A)=r([A\mid b])<n\\\qquad\Rightarrow\text{无穷多解}\end{array}`,
      condition: '实系数方程组，n 是未知量个数（列数）。', tip: '先判断是否相容，有解后再比较秩与未知量个数。', keywords: '有解 相容 解的个数 含参方程组' },
    { id: 'parameter-system', kind: 'method', title: '含参方程组的分类步骤',
      formula: tex`\begin{gathered}[A(t)\mid b(t)]\\\downarrow\ \text{先消固定非零主元}\\\text{再对含参主元分类}\end{gathered}`,
      condition: '若对含参项除法，须先分该项为零和非零。', tip: '每个特殊值回代到除法前的矩阵，分别重算两种秩，并给出题目要求的解。' },
  ],
  'system-kernel': [
    { id: 'nullity', kind: 'criterion', title: '齐次组非零解与基础解系的大小',
      formula: tex`\begin{gathered}\dim\ker A=n-r(A)\\Ax=0\text{ 有非零解}\iff r(A)<n\end{gathered}`,
      condition: 'A 的列数为 n。齐次方程始终有零解。', tip: '满列秩时基础解系为空；零矩阵对应 n 个自由变量，标准基可作为基础解系。', keywords: '秩零化度 齐次线性方程组 零空间 nullity' },
    { id: 'kernel-basis', kind: 'method', title: '自由变量逐个赋值求基础解系',
      formula: tex`\begin{gathered}x_F=e_j\ \Longrightarrow\ \eta_j\\x=\sum_{j=1}^{n-r(A)}c_j\eta_j\end{gathered}`,
      condition: '先用消元确定自由变量组 xꜰ，并用它表示主元变量。', tip: '每次取一个自由变量为 1、其余为 0。检验给定解系时要逐个回代、核对数量并验无关。', keywords: '基础解向量 通解 解空间 求基础解系' },
  ],
  'system-affine': [
    { id: 'particular-plus-kernel', kind: 'formula', title: '非齐次通解：特解加齐次通解',
      formula: tex`\begin{gathered}Ax_0=b\\\Longrightarrow\ \{x:Ax=b\}=x_0+\ker A\end{gathered}`,
      condition: 'Ax=b 有解，x₀ 是任一特解。', tip: '消元后可先把自由变量取零得到一个特解，再加齐次组的基础解系。', keywords: '特解 非齐次 通解 解的结构' },
    { id: 'same-solution-set', kind: 'criterion', title: '同解与由多个特解构造齐次解',
      formula: tex`\begin{gathered}Ax_i=b\ \Longrightarrow\ A(x_i-x_0)=0\\A\Bigl(\sum_i c_i x_i\Bigr)=\Bigl(\sum_i c_i\Bigr)b\end{gathered}`,
      condition: '各 xᵢ 为同一个非齐次方程组的解。', tip: '两组相容方程同解，等价于对应零空间相同且有公共特解。系数和为 1 时保持右端 b。', keywords: '同解方程组 作差 线性组合 公共特解' },
  ],
  'system-cramer': [
    { id: 'cramer-rule', kind: 'formula', title: '克拉默法则',
      formula: tex`x_i=\frac{\det A_i}{\det A}`,
      condition: 'A 为可逆方阵，Aᵢ 用右端 b 替换 A 的第 i 列。', tip: '若只求一个分量，只算对应的两个行列式。det A=0 时改用消元或秩判据。', keywords: '克莱姆 克拉默 Cramer 方程组 行列式' },
    { id: 'cramer-column', kind: 'method', title: '用列线性性理解换列求分量',
      formula: tex`\begin{gathered}b=\sum_jx_j a_j\\\Longrightarrow\det A_i=x_i\det A\end{gathered}`,
      condition: 'A 的列为 aⱼ，x 为 Ax=b 的一个解。', tip: '按替换列的线性性展开。j≠i 的项出现重复列，只留下第 i 项。' },
  ],
  'eigen-definition': [
    { id: 'eigenpair', kind: 'method', title: '求特征值、特征向量与特征空间',
      formula: tex`\begin{gathered}\chi_A(\lambda)=\det(\lambda I-A)=0\\v\in\ker(A-\lambda I),\quad v\ne0\end{gathered}`,
      condition: 'A 为方阵。讨论实特征向量时取实特征根。', tip: '每个根都要重新解齐次方程。特征值可以是零，特征向量必须非零。', keywords: '特征方程 特征多项式 特征根 eigenvalue eigenvector' },
    { id: 'trace-det', kind: 'formula', title: '特征值的和、积与三角矩阵快读',
      formula: tex`\begin{gathered}\sum_i\lambda_i=\operatorname{tr}A\\\prod_i\lambda_i=\det A\end{gathered}`,
      condition: '特征根在复数域中按代数重数计入。三角矩阵的特征值为对角元。', tip: '迹和行列式可复核结果。零是特征值等价于 A 不可逆。', keywords: '迹 trace 重根 三角矩阵' },
    { id: 'eigen-function', kind: 'formula', title: '矩阵多项式与逆的特征值',
      formula: tex`\begin{gathered}Av=\lambda v\\\Longrightarrow\ p(A)v=p(\lambda)v\\\Longrightarrow\ A^{-1}v=\lambda^{-1}v\end{gathered}`,
      condition: 'p 为多项式，v≠0。求逆部分要求 A 可逆。', tip: '适用于幂、平移和数乘。不同的 λ 可能得到相同的 p(λ)，不能据此反推原特征值。', keywords: '矩阵幂 多项式 逆矩阵' },
  ],
  'eigen-similarity': [
    { id: 'similarity-definition', kind: 'formula', title: '相似变换与基变换',
      formula: tex`B=P^{-1}AP\iff AP=PB`,
      condition: '同阶方阵，P 可逆。若 B 是新基下矩阵，P 的列为新基在旧基下的坐标。', tip: '相似描述同一个线性变换在不同基下的矩阵。对角化时常用 AP=PD 逐列核对。', keywords: '相似矩阵 similarity 转换矩阵' },
    { id: 'similarity-invariants', kind: 'criterion', title: '相似不变量与排除相似',
      formula: tex`\begin{gathered}A\sim B\ \Rightarrow\ \chi_A=\chi_B\\r(A-\lambda I)=r(B-\lambda I)\end{gathered}`,
      condition: '相似矩阵还具有相同的迹、行列式、秩及各特征值的几何重数。', tip: '不变量不同可排除相似。特征多项式相同本身仍不足以判定相似。', keywords: '相似判定 几何重数 同特征值 反例' },
  ],
  'eigen-diagonal': [
    { id: 'diagonalizable', kind: 'criterion', title: '相似对角化与重根判定',
      formula: tex`\begin{gathered}A\sim D\\\iff \sum_\lambda \dim\ker(A-\lambda I)=n\end{gathered}`,
      condition: '对当前数域内的不同特征值求和。若特征多项式在该域完全分解，等价于每个特征值的几何重数等于代数重数。', tip: 'n 个互异特征值足够。出现重根时，直接算对应零空间的维数。', keywords: '能否对角化 代数重数 几何重数 diagonalization' },
    { id: 'diagonalize-powers', kind: 'method', title: '构造 P、D 并计算矩阵幂',
      formula: tex`\begin{gathered}P=[v_1\ \cdots\ v_n]\\D=\operatorname{diag}(\lambda_i)\\A^k=PD^kP^{-1}\end{gathered}`,
      condition: 'vᵢ 组成一组基，且与 D 的对角元逐一对应。k 为非负整数，负整数还要求 A 可逆。', tip: '先排 P 的列，再按同样次序排 D。最后用 AP=PD 检查。', keywords: '相似对角化 矩阵乘方 高次幂' },
  ],
  'eigen-symmetric': [
    { id: 'spectral-theorem', kind: 'formula', title: '实对称矩阵的正交对角化',
      formula: tex`\begin{gathered}Q^\mathsf T A Q=D,\quad Q^\mathsf TQ=I\\A=QDQ^\mathsf T\end{gathered}`,
      condition: 'A 为实对称矩阵。所有特征值为实数，有规范正交特征基。', tip: '不同特征值的特征向量已正交，只需在重根对应的特征空间内做施密特正交化。', keywords: '谱定理 谱分解 正交矩阵 对称矩阵 spectral' },
    { id: 'orthogonal-eigenbasis', kind: 'method', title: '求正交矩阵并验算',
      formula: tex`AQ=QD,\qquad q_i^\mathsf Tq_j=\delta_{ij}`,
      condition: 'Q 的列需同时满足特征向量方程和规范正交条件。', tip: '逐特征值求基，必要时正交化，再把所有列归一化。分别核对 AQ 与 QD 以及 QᵀQ。' },
  ],
  'quadratic-matrix': [
    { id: 'quadratic-coefficients', kind: 'method', title: '由二次型配出对称矩阵',
      formula: tex`\begin{gathered}f(x)=x^\mathsf T A x\\=\sum_i a_{ii}x_i^2+2\sum_{i<j}a_{ij}x_ix_j\end{gathered}`,
      condition: '按实对称矩阵 A 表示。', tip: '平方项系数写入对角元。交叉项系数对半分到两个对称位置。', keywords: '二次型矩阵 交叉项 展开 系数' },
    { id: 'symmetric-part', kind: 'formula', title: '一般矩阵只保留对称部分',
      formula: tex`x^\mathsf T Bx=x^\mathsf T\Bigl(\frac{B+B^\mathsf T}{2}\Bigr)x`,
      condition: 'B 为实方阵，x 为相容的实列向量。', tip: '反对称部分贡献为零。二次型唯一确定的是它的对称矩阵。', keywords: '反对称 对称化 对称部分' },
  ],
  'quadratic-congruence': [
    { id: 'congruence', kind: 'formula', title: '合同换元与惯性定理',
      formula: tex`\begin{gathered}x=Cy\ \Longrightarrow\ f=y^\mathsf T(C^\mathsf TAC)y\\\operatorname{In}(A)=(p,q,z)\end{gathered}`,
      condition: 'A 为实对称，C 可逆时正、负、零惯性指数保持。', tip: '实对称矩阵合同当且仅当惯性三元组相同。合同允许改变非零特征值的大小。', keywords: '合同矩阵 正惯性指数 负惯性指数 惯性定理' },
    { id: 'compare-transformations', kind: 'criterion', title: '矩阵等价、相似、合同的区别',
      formula: tex`\begin{array}{ll}\text{等价}&B=PAQ\\\text{相似}&B=P^{-1}AP\\\text{合同}&B=P^\mathsf T A P\end{array}`,
      condition: '变换矩阵可逆且尺寸相容；比较惯性时要求实对称。', tip: '等价看尺寸和秩，相似看同一线性变换在不同基下的表示，合同看二次型的可逆换元。', keywords: '等价 相似 合同 三种变换 区别' },
  ],
  'quadratic-normal': [
    { id: 'normal-form', kind: 'formula', title: '标准形、规范形与二次型的秩',
      formula: tex`\begin{gathered}y_1^2+\cdots+y_p^2\\-y_{p+1}^2-\cdots-y_{p+q}^2\\r(A)=p+q\end{gathered}`,
      condition: '规范形来自实可逆换元。标准形无交叉项，规范形进一步把非零系数缩放为 ±1。', tip: '零项数为 n−p−q。需要正交变换时，保留特征值作为系数。', keywords: '规范型 标准型 标准形 规范形' },
    { id: 'complete-square', kind: 'method', title: '配方法：消去含主变量的交叉项',
      formula: tex`\begin{gathered}a x_1^2+2x_1L+g\\=a(x_1+L/a)^2+g-L^2/a\end{gathered}`,
      condition: 'a≠0，L 与 g 只含剩下的变量。', tip: '若所有平方项都为零但有交叉项，先用和差换元得到平方项，如 4xy=(x+y)²−(x−y)²。', keywords: '配方 配平方 交叉项 和差变换' },
    { id: 'quadratic-orthogonal', kind: 'method', title: '用正交变换把二次型化为标准形',
      formula: tex`\begin{gathered}x=Qy,\quad Q^\mathsf TAQ=D\\\Longrightarrow\ f=\sum_i\lambda_i y_i^2\end{gathered}`,
      condition: '题目要求正交变换时，Q 由规范正交特征向量组成。', tip: '先写对称矩阵再正交对角化。若只要惯性，数特征值符号或用可逆配方。', keywords: '正交变换 主轴 正交标准形' },
  ],
  'quadratic-definite': [
    { id: 'positive-definite', kind: 'criterion', title: '正定：特征值、顺序主子式与惯性',
      formula: tex`\begin{gathered}A\succ0\iff\lambda_i>0\ (\forall i)\\\iff\Delta_k>0\ (k=1,\dots,n)\end{gathered}`,
      condition: 'A 为实对称，Δₖ 是左上角 k 阶顺序主子式。', tip: '正定意味着对任意非零 x 有 xᵀAx>0。只知道 det A>0 或各对角元为正，仍不能判定正定。', keywords: '正定二次型 SPD Sylvester 西尔维斯特' },
    { id: 'semidefinite', kind: 'criterion', title: '负定、正负半定与不定',
      formula: tex`\begin{gathered}A\prec0\iff (-1)^k\Delta_k>0\ (\forall k)\\A\succeq0\iff\lambda_i\ge0\ (\forall i)\\A\preceq0\iff\lambda_i\le0\ (\forall i)\end{gathered}`,
      condition: 'A 为实对称。出现正、负两类特征值即为不定。', tip: '正半定等价于所有主子式非负，只查顺序主子式不够。判负半定时也可检查 −A 是否正半定。', keywords: '负定 半正定 半负定 不定 PSD' },
    { id: 'definite-parameter', kind: 'method', title: '含参正定题与二元判定',
      formula: tex`\begin{gathered}\det A=ac-b^2,\quad A=\begin{pmatrix}a&b\\b&c\end{pmatrix}\\A\succ0\iff a>0\text{ 且 }ac-b^2>0\end{gathered}`,
      condition: '实对称二阶矩阵。更高阶列出各阶顺序主子式严格为正。', tip: '求全部严格不等式的交集。边界若满足某个主子式为零，须另查半定或不定，不能归为正定。', keywords: '含参正定 正定范围 二次型参数' },
  ],
}

export type ReferenceEntry = ReferenceCard & { topic: CourseTopic }

export const referenceEntries: readonly ReferenceEntry[] = courseTopics.flatMap((topic) =>
  cards[topic.id].map((card) => ({ ...card, topic })),
)

function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase()
    .replaceAll('−', '-')
    .replace(/[\s\\^_{}()[\]·，、,:：]/g, '')
}

export function findReferences(query: string) {
  const terms = query.trim().split(/\s+/u).map(normalize).filter(Boolean)
  return referenceEntries.filter((entry) => {
    const fields = [entry.title, entry.topic.title, entry.condition, entry.tip, entry.keywords ?? '', entry.formula].map(normalize)
    return terms.every((term) => fields.some((field) => field.includes(term)))
  })
}
