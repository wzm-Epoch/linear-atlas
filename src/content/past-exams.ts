import type { ChapterId } from './curriculum.ts'
import type { PastExamQuestion } from './question-types.ts'

const tex = String.raw
type ExamDetails = {
  chapterId: ChapterId
  topicIds: readonly string[]
  prompt: string
  expression: string
  choices: readonly [string, string, string]
  correct: 0 | 1 | 2
  solution: readonly string[]
  solutionExpression?: string
  id?: string
}

function paperPath(year: number) {
  if (year === 2011) return 'https://yz.chsi.com.cn/kyzx/math/201101/20110117/160845650.html'
  if (year === 2012) return 'https://yz.chsi.com.cn/kyzx/math/201201/20120110/276632770.html'
  if (year < 2010) return 'https://github.com/TsekaLuk/Kaoyan-Math1-Papers/blob/main/papers/' + encodeURIComponent(year + '年考研数学(一)真题.md')
  return 'https://github.com/3056810551/Math-I-Past-Exams/blob/main/' +
    encodeURIComponent(year + '年全国硕士研究生招生考试' + (year <= 2021 ? ' ' : '') + '数学（一）.md')
}

function exam(year: number, questionNumber: string, details: ExamDetails): PastExamQuestion {
  const { choices, correct, id, ...content } = details
  const optionIds = ['a', 'b', 'c'] as const
  const scanned = year === 2011 || year === 2012
  return {
    ...content,
    id: id ?? 'math1-exam-' + year + '-' + questionNumber.replace('（Ⅰ）', '-1').replace('（Ⅱ）', '-2'),
    subject: 'math-1',
    type: 'single-choice',
    difficulty: /^\d{1,2}$/.test(questionNumber) && Number(questionNumber) <= 10 ? 'basic' : 'comprehensive',
    skills: ['真题训练'],
    options: choices.map((label, index) => ({ id: optionIds[index], label })),
    answer: optionIds[correct],
    source: {
      kind: 'past-exam', year, subject: 'math-1', questionNumber,
      edition: scanned ? '研招网刊登的数学一试卷扫描' : '数学一试卷公开转录',
      url: paperPath(year), locator: '第 ' + questionNumber + ' 题',
      reviewedBy: 'GPT', checkedOn: '2026-11-29', sourceStatus: 'verified',
      presentationRights: '本站改写题干和选项，保留相关数学条件并提供独立解析。',
    },
    review: { role: 'GPT', checkedOn: '2026-11-29', method: '对照试卷题号与数学条件，独立复算站内选项和解析' },
  }
}

export const determinantExamReference = exam(2012, '20（Ⅰ）', {
  id: 'det-past-2012-20-1', chapterId: 'determinants', topicIds: ['det-expansion', 'det-calculation'],
  prompt: '计算这个四阶矩阵的行列式。参数 a 为实数。',
  expression: tex`A=\begin{pmatrix}1&a&0&0\\0&1&a&0\\0&0&1&a\\a&0&0&1\end{pmatrix}`,
  choices: ['1 + a⁴', '1 − a⁴', 'a⁴ − 1'], correct: 1,
  solution: ['按第一行展开，第一项留下主对角线为 1 的上三角矩阵，贡献为 1。', '第二项的余子式为 a³，代数余子式带负号，因此第二项贡献 −a⁴。'],
  solutionExpression: tex`\det A=1-a^4.`,
})

export const matrixExamReference = exam(2011, '5', {
  id: 'matrix-past-2011-05', chapterId: 'matrices', topicIds: ['matrix-elementary', 'matrix-inverse'],
  prompt: '对三阶矩阵 A，先将第二列加到第一列，再交换第二行和第三行，结果是单位矩阵。用下列两个初等矩阵表示 A。',
  expression: tex`P_1=\begin{pmatrix}1&0&0\\1&1&0\\0&0&1\end{pmatrix},\quad P_2=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}`,
  choices: ['P₁P₂', 'P₁⁻¹P₂', 'P₂P₁⁻¹'], correct: 2,
  solution: ['列倍加对应右乘 P₁，交换两行对应左乘 P₂，所以 P₂AP₁ = I₃。', '左右分别乘相应的逆矩阵。交换同一对行两次会复原，因此 P₂⁻¹ = P₂。'],
  solutionExpression: tex`A=P_2^{-1}P_1^{-1}=P_2P_1^{-1}.`,
})

export const vectorExamReference = exam(2011, '20', {
  id: 'vector-exam-2011-20', chapterId: 'vectors', topicIds: ['vector-span', 'vector-rank'],
  prompt: 'A、B 的列分别构成两组向量。已知 A 的各列无法全部用 B 的列线性表示。求 a，并确定 B 的第三列在 A 的列基下的坐标。',
  expression: tex`A=\begin{pmatrix}1&0&1\\0&1&3\\1&1&5\end{pmatrix},\quad B=\begin{pmatrix}1&1&3\\1&2&4\\1&3&a\end{pmatrix}`,
  choices: ['a = 5，坐标为 (5,10,−2)ᵀ', 'a = 5，坐标为 (1,2,0)ᵀ', 'a = 2，坐标为 (5,10,−2)ᵀ'], correct: 0,
  solution: ['A 的行列式为 1，三列张成整个 ℝ³。B 的前两列无关，第三列必须是前两列的线性组合。', '前两行确定组合系数为 2、1，第三行给 a = 5。', '解 AC = B 得以下系数矩阵，三列分别是 B 的三列在 A 的列基下的坐标。'],
  solutionExpression: tex`a=5,\qquad C=\begin{pmatrix}2&1&5\\4&2&10\\-1&0&-2\end{pmatrix}.`,
})

export const systemExamReference = exam(2012, '20（Ⅱ）', {
  id: 'system-exam-2012-20-2', chapterId: 'linear-systems', topicIds: ['system-rank', 'system-affine'],
  prompt: '找出使 Ax = b 有无穷多解的实数 a，并选出对应通解。t 取遍实数。',
  expression: tex`A=\begin{pmatrix}1&a&0&0\\0&1&a&0\\0&0&1&a\\a&0&0&1\end{pmatrix},\qquad b=\begin{pmatrix}1\\-1\\0\\0\end{pmatrix}`,
  choices: ['a = 1，x = (t,1−t,t,−t)ᵀ', 'a = −1，x = (t,t−1,t,t)ᵀ', 'a = −1，x = (t,t+1,t,t)ᵀ'], correct: 1,
  solution: ['行列式为 1−a⁴，所以只需检查 a = ±1。', 'a = 1 时，后两式给 x₁ = x₃，前两式的右端却不同，方程组不相容。', 'a = −1 时，后两式给 x₁ = x₃ = x₄ = t，首式给 x₂ = t−1，第二式自动成立。'],
})

export const eigenExamReference = exam(2011, '21', {
  id: 'eigen-exam-2011-21', chapterId: 'eigenvalues', topicIds: ['eigen-definition', 'eigen-symmetric'],
  prompt: '秩为 2 的三阶实对称矩阵 A 满足下面的等式。A 的全部特征值是什么？',
  expression: tex`A\begin{pmatrix}1&1\\0&0\\-1&1\end{pmatrix}=\begin{pmatrix}-1&1\\0&0\\1&1\end{pmatrix}`,
  choices: ['−1、1、1', '0、1、2', '−1、0、1'], correct: 2,
  solution: ['逐列读等式，(1,0,−1)ᵀ 对应 −1，(1,0,1)ᵀ 对应 1。秩为 2，第三个特征值为 0。', '由实对称性，零特征方向可取与前两列正交的 (0,1,0)ᵀ。三个方向单位化后即可通过正交分解恢复 A。'],
  solutionExpression: tex`A=\begin{pmatrix}0&0&1\\0&0&0\\1&0&0\end{pmatrix}.`,
})

export const quadraticExamReference = exam(2012, '21', {
  id: 'quadratic-exam-2012-21', chapterId: 'quadratic-forms', topicIds: ['quadratic-matrix', 'quadratic-normal'],
  prompt: '设二次型 f 的秩为 2，求参数 a 以及经正交变换得到的标准形。下列哪组结果正确？',
  expression: tex`A=\begin{pmatrix}1&0&1\\0&1&1\\-1&0&a\end{pmatrix},\qquad f(x)=x^{\mathsf T}A^{\mathsf T}Ax`,
  choices: ['a = −1，(3+√3)y₁² + (3−√3)y₂²', 'a = 1，(3+√3)y₁² + (3−√3)y₂²', 'a = −1，(3+√3)y₁² − (3−√3)y₂²'], correct: 0,
  solution: ['AᵀA 与 A 同秩，故 det A = a+1 = 0。代入得 AᵀA 的三行为 (2,0,2)、(0,1,1)、(2,1,3)。', '特征多项式为 λ(λ²−6λ+6)。按 3+√3、3−√3、0 的顺序选规范正交的特征向量作为 Q 的列，令 x = Qy。'],
  solutionExpression: tex`Q=\frac{1}{2\sqrt3}\begin{pmatrix}2&2&2\\ \sqrt3-1&-\sqrt3-1&2\\ 1+\sqrt3&1-\sqrt3&-2\end{pmatrix}.`,
})

export const pastExamQuestions: readonly PastExamQuestion[] = [
  determinantExamReference, matrixExamReference, vectorExamReference,
  systemExamReference, eigenExamReference, quadraticExamReference,
  exam(2007, '7', {
    chapterId: 'vectors', topicIds: ['vector-independence'],
    prompt: 'u、v、w 线性无关。把它们按下列方式重组，哪一组的三个新向量线性相关？',
    expression: tex`(u,v,w)\text{ 线性无关}`,
    choices: ['u+v，v+w，w+u', 'u−2v，v−2w，w−2u', 'u−v，v−w，w−u'], correct: 2,
    solution: ['第三组三个向量相加为零，得到非平凡线性关系。', '前两组的系数矩阵行列式分别为 2 和 −7，均非零。'],
  }),
  exam(2007, '8', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-congruence'],
    prompt: '判断这两个实对称矩阵的关系。',
    expression: tex`A=\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix},\qquad B=\operatorname{diag}(1,1,0)`,
    choices: ['既合同又相似', '合同，但不相似', '相似，但不合同'], correct: 1,
    solution: ['A 等于 3I 减去全 1 矩阵，特征值为 3、3、0。B 的特征值为 1、1、0。', '两者的正、负、零惯性指数相同，所以合同。特征值不同，所以不相似。'],
  }),
  exam(2007, '15', {
    chapterId: 'matrices', topicIds: ['matrix-rank', 'matrix-operations'],
    prompt: '对下列移位矩阵连乘三次。所得 A³ 的秩是多少？',
    expression: tex`A=\begin{pmatrix}0&1&0&0\\0&0&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}`,
    choices: ['0', '1', '2'], correct: 1,
    solution: ['A 每作用一次，都把标准基向量往前移一位，e₁ 则变成零向量。', 'A³ 只把 e₄ 映为 e₁，其余基向量均映为零，所以秩为 1。'],
  }),
  exam(2008, '5', {
    chapterId: 'matrices', topicIds: ['matrix-inverse', 'matrix-operations'],
    prompt: 'A 是非零方阵，满足 A³ = 0。比较 I−A 与 I+A 的可逆性。',
    expression: tex`A^3=O,\quad A\ne O`,
    choices: ['两者均可逆', '只有 I−A 可逆', '两者均不可逆'], correct: 0,
    solution: ['(I−A)(I+A+A²)=I−A³=I。', '(I+A)(I−A+A²)=I+A³=I，因此两者都可逆。'],
  }),
  exam(2008, '13', {
    chapterId: 'eigenvalues', topicIds: ['eigen-definition', 'eigen-similarity'],
    prompt: 'u、v 是二维空间的一组基。矩阵 A 对这两个向量的作用如下，求 A 的非零特征值。',
    expression: tex`Au=0,\qquad Av=2u+v`,
    choices: ['2', '1', '−1'], correct: 1,
    solution: ['在基 (u,v) 下，把 Au 和 Av 的坐标依次写成两列。', '得到上三角矩阵，对角元为 0 和 1，所以唯一的非零特征值是 1。'],
  }),
  exam(2009, '5', {
    chapterId: 'vectors', topicIds: ['vector-change'],
    prompt: '已知 u、v、w 是一组基。若 C = BP，矩阵 P 的第二列是什么？',
    expression: tex`B=[u\ \ v/2\ \ w/3],\qquad C=[u+v\ \ v+w\ \ w+u]`,
    choices: ['(0,1,1)ᵀ', '(0,3,2)ᵀ', '(0,2,3)ᵀ'], correct: 2,
    solution: ['P 的第二列是 C 的第二个基向量，在 B 的基下的坐标。', 'v+w = 0·u + 2(v/2) + 3(w/3)，所以这一列为 (0,2,3)ᵀ。'],
  }),
  exam(2009, '6', {
    chapterId: 'matrices', topicIds: ['matrix-blocks', 'matrix-inverse'],
    prompt: 'A、B 都是二阶矩阵。求分块矩阵 M 的伴随矩阵右上块。',
    expression: tex`\det A=2,\quad\det B=3,\qquad M=\begin{pmatrix}O&A\\B&O\end{pmatrix}`,
    choices: ['2B*', '3A*', '3B*'], correct: 0,
    solution: ['交换两组各有两列的块，符号乘 (−1)⁴ = 1，所以 det M = det A · det B = 6。', 'M⁻¹ 的右上块为 B⁻¹，故 M* 的右上块为 6B⁻¹ = 2B*。'],
  }),
  exam(2009, '13', {
    chapterId: 'eigenvalues', topicIds: ['eigen-definition'],
    prompt: 'u、v 为三维列向量。根据给出的内积，求外积矩阵 vuᵀ 的非零特征值。',
    expression: tex`u^{\mathsf T}v=2,\qquad A=vu^{\mathsf T}`,
    choices: ['−2', '1', '2'], correct: 2,
    solution: ['Av = v(uᵀv) = 2v，且 v 非零。', 'A 的像空间是 v 张成的直线。任何非零特征值的特征向量都在这条直线上，因此只有 2。'],
  }),
  exam(2010, '5', {
    chapterId: 'matrices', topicIds: ['matrix-rank'],
    prompt: '矩阵 A、B 的形状如下，且 AB 是 m 阶单位矩阵。下列哪组秩对所有符合条件的 m、n 都成立？',
    expression: tex`A\in\mathbb R^{m\times n},\quad B\in\mathbb R^{n\times m},\quad AB=I_m`,
    choices: ['m、m', 'm、n', 'n、n'], correct: 0,
    solution: ['AB 的秩为 m，因此 A 和 B 的秩各自至少为 m。', 'A 只有 m 行，B 只有 m 列，两者的秩又至多为 m。'],
  }),
  exam(2010, '6', {
    chapterId: 'eigenvalues', topicIds: ['eigen-symmetric', 'eigen-diagonal'],
    prompt: 'A 是秩为 3 的四阶实对称矩阵，满足所示方程。选出它相似的对角矩阵的对角元。',
    expression: tex`A^2+A=O,\qquad r(A)=3`,
    choices: ['1、1、1、0', '−1、−1、−1、0', '−1、−1、1、0'], correct: 1,
    solution: ['每个特征值都满足 λ²+λ=0，故只能是 0 或 −1。', '实对称矩阵可对角化，秩为 3 意味着恰有三个非零对角元。'],
  }),
  exam(2010, '20（Ⅰ）', {
    chapterId: 'linear-systems', topicIds: ['system-rank'],
    prompt: '方程组 Ax = b 已知有两个不同的解。求 λ 和 a。',
    expression: tex`A=\begin{pmatrix}\lambda&1&1\\0&\lambda-1&0\\1&1&\lambda\end{pmatrix},\qquad b=\begin{pmatrix}a\\1\\1\end{pmatrix}`,
    choices: ['λ = 1，a = 2', 'λ = −1，a = 0', 'λ = −1，a = −2'], correct: 2,
    solution: ['有不同的解，所以 det A = (λ−1)(λ²−1) = 0。λ=1 会让第二式变成 0=1。', 'λ=−1 时第二式给 x₂=−1/2，首末两式相加得 2x₂=a+1，故 a=−2。'],
  }),
  exam(2012, '13', {
    chapterId: 'matrices', topicIds: ['matrix-rank'],
    prompt: 'u 是三维单位列向量。用 u 构造的矩阵 P 有几个线性无关的列？',
    expression: tex`P=I_3-uu^{\mathsf T},\qquad u^{\mathsf T}u=1`,
    choices: ['1', '2', '3'], correct: 1,
    solution: ['Pu=0；对任何与 u 垂直的 v，有 Pv=v。', '所以 P 的像空间是与 u 垂直的二维平面，秩为 2。'],
  }),
  exam(2013, '5', {
    chapterId: 'vectors', topicIds: ['vector-rank', 'vector-span'],
    prompt: 'C=AB，且 B 可逆。A 和 C 的哪一组向量一定张成相同的空间？',
    expression: tex`A,B,C\in\mathbb R^{n\times n},\qquad C=AB`,
    choices: ['列向量组', '行向量组', '行、列向量组都满足'], correct: 0,
    solution: ['C 的每一列都是 A 的列的线性组合。', '又有 A=CB⁻¹，因而 A 的列也能用 C 的列表示。这给出列空间相同。'],
  }),
  exam(2013, '13', {
    chapterId: 'determinants', topicIds: ['det-expansion', 'det-calculation'],
    prompt: '三阶非零实矩阵 A 的每个元素和它的代数余子式相加为零。计算 det A。',
    expression: tex`a_{ij}+C_{ij}=0\qquad (i,j=1,2,3)`,
    choices: ['0', '1', '−1'], correct: 2,
    solution: ['伴随矩阵是代数余子式矩阵的转置，所以 A* = −Aᵀ。由 AA* = (det A)I 得 −AAᵀ = (det A)I。', '若 det A 为 0，则 AAᵀ=0，迫使 A=0。对等式取行列式并约去 (det A)² 得 det A=−1。'],
  }),
  exam(2014, '5', {
    chapterId: 'determinants', topicIds: ['det-properties', 'det-calculation'],
    prompt: '通过交换行列把这个行列式化成分块对角形式。它的值是什么？',
    expression: tex`D=\begin{vmatrix}0&a&b&0\\a&0&0&b\\0&c&d&0\\c&0&0&d\end{vmatrix}`,
    choices: ['(ad−bc)²', '−(ad−bc)²', 'a²d²−b²c²'], correct: 1,
    solution: ['将行按 (1,3,2,4) 重排，需要一次交换。按 (2,3,1,4) 重排列，需要两次交换。', '结果有两个相同的对角块，每块的行列式是 ad−bc。总交换次数为奇数，须保留负号。'],
  }),
  exam(2014, '13', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-congruence', 'quadratic-normal'],
    prompt: '参数 a 取何值时，这个实二次型恰有一个负平方项？',
    expression: tex`f=x_1^2-x_2^2+2ax_1x_3+4x_2x_3`,
    choices: ['−2 ≤ a ≤ 2', '−2 < a < 2', 'a < −2 或 a > 2'], correct: 0,
    solution: ['配方得 (x₁+ax₃)²−(x₂−2x₃)²+(4−a²)x₃²。', '第二项恒负，第三项不可再为负，故 4−a²≥0。等号对应零项，仍只有一个负平方项。'],
  }),
  exam(2014, '20（Ⅰ）', {
    chapterId: 'linear-systems', topicIds: ['system-kernel', 'system-elimination'],
    prompt: '求 Ax=0 的一组基础解系。下列哪个向量能单独构成这组解系？',
    expression: tex`A=\begin{pmatrix}1&-2&3&-4\\0&1&-1&1\\1&2&0&-3\end{pmatrix}`,
    choices: ['(1,2,3,1)ᵀ', '(−1,2,3,−1)ᵀ', '(−1,2,3,1)ᵀ'], correct: 2,
    solution: ['第二式写成 x₂=x₃−x₄，代入首式得 x₁=2x₄−x₃。', '再代末式得 x₃=3x₄。取自由变量 x₄=1，得到 (−1,2,3,1)ᵀ。'],
  }),
  exam(2015, '5', {
    chapterId: 'linear-systems', topicIds: ['system-rank'],
    prompt: '哪些实数 a、d 使 Ax=b 有无穷多解？令 S={1,2}。',
    expression: tex`A=\begin{pmatrix}1&1&1\\1&2&a\\1&4&a^2\end{pmatrix},\qquad b=\begin{pmatrix}1\\d\\d^2\end{pmatrix}`,
    choices: ['a∉S 且 d∉S', 'a∈S 且 d∈S', 'a∈S 且 d∉S'], correct: 1,
    solution: ['三列来自参数 1、2、a 的范德蒙德矩阵。a∉S 时矩阵可逆，只能有唯一解。', 'a∈S 时秩为 2。只有 d∈S 时，b 落在前两列张成的平面内，否则参数 1、2、d 又组成可逆的范德蒙德矩阵。'],
  }),
  exam(2015, '6', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-normal'],
    prompt: '原正交基下的标准形如下。把基向量重排并变号，求在新基下的二次型。',
    expression: tex`P=[e_1\ \ e_2\ \ e_3],\quad Q=[e_1\ \ -e_3\ \ e_2],\qquad f(Py)=2y_1^2+y_2^2-y_3^2`,
    choices: ['2y₁²−y₂²+y₃²', '2y₁²+y₂²−y₃²', '2y₁²−y₂²−y₃²'], correct: 0,
    solution: ['新基第二列来自旧基第三列，第三列来自旧基第二列。', '对应系数交换位置，基向量的负号在平方后消去。'],
  }),
  exam(2016, '13', {
    chapterId: 'determinants', topicIds: ['det-expansion', 'det-calculation'],
    prompt: '将这个关于 λ 的四阶行列式写成多项式。',
    expression: tex`\begin{vmatrix}\lambda&-1&0&0\\0&\lambda&-1&0\\0&0&\lambda&-1\\4&3&2&\lambda+1\end{vmatrix}`,
    choices: ['λ⁴+λ³+2λ²+3λ−4', 'λ⁴+2λ³+3λ²+4λ', 'λ⁴+λ³+2λ²+3λ+4'], correct: 2,
    solution: ['按末行展开。从右向左看，四列对应的代数余子式分别为 λ³、λ²、λ、1。', '相应项相加得到 (λ+1)λ³+2λ²+3λ+4。'],
  }),
  exam(2017, '13', {
    chapterId: 'vectors', topicIds: ['vector-rank'],
    prompt: 'u、v、w 是三维空间的一组基。向量组 Au、Av、Aw 的秩等于多少？',
    expression: tex`A=\begin{pmatrix}1&0&1\\1&1&2\\0&1&1\end{pmatrix}`,
    choices: ['2', '1', '3'], correct: 0,
    solution: ['基矩阵 [u v w] 可逆，右乘它不改变 A 的秩。', 'A 的第三列是前两列之和，前两列无关，所以所求秩为 2。'],
  }),
  exam(2017, '20（Ⅱ）', {
    chapterId: 'linear-systems', topicIds: ['system-affine', 'system-kernel'],
    prompt: 'A 是有三个不同特征值的三阶矩阵。它的三列和右端 b 如下。求 Ax=b 的通解，t 取遍实数。',
    expression: tex`A=[u\ \ v\ \ u+2v],\qquad b=2u+3v`,
    choices: ['(2+t,3+2t,t)ᵀ', '(2−t,3−2t,t)ᵀ', '(2−2t,3−t,t)ᵀ'], correct: 1,
    solution: ['第三列依赖于前两列，因此 0 是一个特征值。另有两个不同的非零特征值，故秩为 2，u、v 线性无关。', '比较两边的系数得 x₁+x₃=2、x₂+2x₃=3，置 x₃=t 即得所求。'],
  }),
  exam(2018, '6', {
    chapterId: 'matrices', topicIds: ['matrix-rank', 'matrix-blocks'],
    prompt: 'A、B 为同阶方阵，把 A 与 AB 横向拼接。所得矩阵的秩一定等于什么？',
    expression: tex`M=[A\ \ AB]`,
    choices: ['r(AB)', 'max{r(A),r(B)}', 'r(A)'], correct: 2,
    solution: ['AB 的列都是 A 的列的线性组合，拼上它们不会增加秩。', '拼接矩阵包含 A 的全部列，所以秩正好是 r(A)。'],
  }),
  exam(2018, '13', {
    chapterId: 'determinants', topicIds: ['det-calculation'],
    prompt: '二阶矩阵 A 有两个不同的特征值，对应特征向量 u、v。根据所示关系确定 det A。',
    expression: tex`A^2(u+v)=u+v`,
    choices: ['−1', '0', '1'], correct: 0,
    solution: ['u、v 线性无关。沿这两个方向比较系数，两个特征值的平方都等于 1。', '特征值不同，所以分别为 1 和 −1，乘积即 det A。'],
  }),
  exam(2018, '20（Ⅱ）', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-normal', 'quadratic-congruence'],
    prompt: '哪个参数值会使这个实二次型的规范形只有两项正平方？',
    expression: tex`f=(x_1-x_2+x_3)^2+(x_2+x_3)^2+(x_1+ax_3)^2`,
    choices: ['a = −2', 'a = 2', 'a = 0'], correct: 1,
    solution: ['这是平方和，没有负项。秩下降时，三条线性式必须有非零的公共零点。', '前两式得 x₂=−x₃、x₁=−2x₃，代入第三式得 (a−2)x₃=0。a=2 时零空间一维，因此秩为 2。'],
  }),
  exam(2019, '5', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-congruence', 'quadratic-normal'],
    prompt: '三阶实对称矩阵 A 满足下面两个条件。二次型 xᵀAx 的规范形有多少个正项和负项？',
    expression: tex`A^2+A=2I,\qquad\det A=4`,
    choices: ['2 正、1 负', '3 正、0 负', '1 正、2 负'], correct: 2,
    solution: ['每个特征值 λ 满足 λ²+λ−2=0，所以 λ=1 或 −2。', '三个特征值的乘积为 4，只能由一个 1 和两个 −2 得到。'],
  }),
  exam(2019, '13', {
    chapterId: 'linear-systems', topicIds: ['system-kernel'],
    prompt: 'u、v 线性无关。求下列矩阵对应的齐次方程的通解，t 取遍实数。',
    expression: tex`A=[u\ \ v\ \ -u+2v],\qquad Ax=0`,
    choices: ['x = t(1,−2,1)ᵀ', 'x = t(−1,2,1)ᵀ', 'x = t(1,2,−1)ᵀ'], correct: 0,
    solution: ['展开左侧得到 (x₁−x₃)u+(x₂+2x₃)v。独立性要求两个系数都为零。', '取 x₃=t，得到 x₁=t、x₂=−2t。'],
  }),
  exam(2019, '20（Ⅰ）', {
    chapterId: 'vectors', topicIds: ['vector-basis', 'vector-span'],
    prompt: '列向量组成的矩阵 B 可逆。若向量 v 在这组列基中的坐标为 (b,c,1)ᵀ，求参数 (a,b,c)。',
    expression: tex`B=\begin{pmatrix}1&1&1\\2&3&a\\1&2&3\end{pmatrix},\qquad v=\begin{pmatrix}1\\1\\1\end{pmatrix}`,
    choices: ['(1,−2,2)', '(3,2,−2)', '(3,−2,2)'], correct: 1,
    solution: ['把坐标乘回 B，第一、三行给 b+c=0 和 b+2c=−2，所以 b=2、c=−2。', '第二行给 2b+3c+a=1，因此 a=3。'],
  }),
  exam(2020, '5', {
    chapterId: 'matrices', topicIds: ['matrix-elementary'],
    prompt: '矩阵 A 经一系列初等列操作得到 B。下面哪个关系一定存在，其中 P 可逆？',
    expression: tex`A\xrightarrow{\ \text{初等列变换}\ }B`,
    choices: ['PA = B', 'PB = A', 'BP = A'], correct: 2,
    solution: ['每次列操作都等价于右乘某个初等矩阵，因此有 B=AQ，且 Q 可逆。', '取 P=Q⁻¹ 即得 BP=A。左乘作用于行，不能保证题中的关系。'],
  }),
  exam(2020, '13', {
    chapterId: 'determinants', topicIds: ['det-calculation', 'det-properties'],
    prompt: '计算下面的四阶行列式。可以先把它看作四个二阶块。',
    expression: tex`\begin{vmatrix}a&0&-1&1\\0&a&1&-1\\-1&1&a&0\\1&-1&0&a\end{vmatrix}`,
    choices: ['a²(a²−4)', 'a²(a²+4)', '(a²−4)²'], correct: 0,
    solution: ['记右上块为 B，对角块为 aI。对称和反对称的块向量分别对应 aI+B 和 aI−B。', 'B 的特征值为 0、−2，四个特征值为 a、a−2、a、a+2。相乘得到 a²(a²−4)。'],
  }),
  exam(2020, '20（Ⅰ）', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-matrix', 'quadratic-normal'],
    prompt: '两个二次型经正交变换互相对应。已知 a≥b，求 (a,b)。',
    expression: tex`f(x)=x_1^2-4x_1x_2+4x_2^2,\qquad g(y)=ay_1^2+4y_1y_2+by_2^2`,
    choices: ['(5,0)', '(4,1)', '(3,2)'], correct: 1,
    solution: ['对应的两个对称矩阵正交相似，所以迹都为 5、行列式都为 0。', '于是 a+b=5，ab−4=0。结合 a≥b 得 a=4、b=1。'],
  }),
  exam(2021, '5', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-congruence', 'quadratic-normal'],
    prompt: '求下列二次型的正、负惯性指数。',
    expression: tex`f=(x_1+x_2)^2+(x_2+x_3)^2-(x_3-x_1)^2`,
    choices: ['2 正、1 负', '2 正、0 负', '1 正、1 负'], correct: 2,
    solution: ['令 u=x₁+x₂、v=x₂+x₃，则 x₃−x₁=v−u，所以 f=2uv。', '把 u、v 改写成和、差坐标后得到一正一负两个平方，第三个独立坐标的系数为 0。'],
  }),
  exam(2021, '15', {
    chapterId: 'determinants', topicIds: ['det-expansion', 'det-properties'],
    prompt: '三阶矩阵 A 每行的元素和为 2，且 det A=3。求第一列各元素的代数余子式之和。',
    expression: tex`\det A=3,\qquad \sum_{j=1}^3a_{ij}=2\quad(i=1,2,3)`,
    choices: ['3/2', '3', '2/3'], correct: 0,
    solution: ['把第一列换成全 1 列后，沿这一列展开，结果就是所求的余子式之和。', '全 1 列等于原矩阵三列之和的一半。按列线性展开，后两项因出现重复列而为 0，结果是 det A 的一半。'],
  }),
  exam(2022, '5', {
    chapterId: 'eigenvalues', topicIds: ['eigen-diagonal'],
    prompt: '对三阶矩阵，下面哪项条件能保证可对角化，并且存在可对角化矩阵不满足它？',
    expression: tex`A\in\mathbb R^{3\times3}`,
    choices: ['有三个不同的实特征值', '有三个线性无关的实特征向量', '有三个两两线性无关的实特征向量'], correct: 0,
    solution: ['不同特征值的特征向量线性无关，所以第一个条件保证可对角化。单位矩阵可对角化但只有一个特征值。', '三个线性无关的特征向量是充要条件。两两独立还可能都在同一特征平面里，不能保证有三个独立向量。'],
  }),
  exam(2022, '15', {
    chapterId: 'matrices', topicIds: ['matrix-inverse', 'matrix-operations'],
    prompt: 'A 及 I−A 均可逆。B 满足所示矩阵等式，求 B−A。',
    expression: tex`[I-(I-A)^{-1}]B=A`,
    choices: ['I', '−I', 'A−I'], correct: 1,
    solution: ['左乘 I−A，等式化为 −AB=(I−A)A。', '右端也可写作 A(I−A)。左乘 A⁻¹ 后得 −B=I−A，即 B−A=−I。'],
  }),
  exam(2022, '21（Ⅱ）', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-normal', 'quadratic-matrix'],
    prompt: '写出这个三元二次型在正交变换下的标准形。约定先写非零项。',
    expression: tex`f(x)=\sum_{i=1}^{3}\sum_{j=1}^{3}ijx_ix_j`,
    choices: ['6y₁²', 'y₁²+4y₂²+9y₃²', '14y₁²'], correct: 2,
    solution: ['该二次型是 (x₁+2x₂+3x₃)²，对应矩阵为 uuᵀ，其中 u=(1,2,3)ᵀ。', '取 u/√14 为首个正交基向量并补齐基，其余方向的特征值均是 0；非零特征值为 ‖u‖²=14。'],
  }),
  exam(2023, '5', {
    chapterId: 'matrices', topicIds: ['matrix-blocks', 'matrix-rank'],
    prompt: '同阶方阵 A、B、C 满足 ABC=O。下面哪组秩的大小关系对所有符合条件的 A、B、C 都成立？',
    expression: tex`M_1=\begin{pmatrix}O&A\\BC&I\end{pmatrix},\quad M_2=\begin{pmatrix}AB&C\\O&I\end{pmatrix},\quad M_3=\begin{pmatrix}I&AB\\AB&O\end{pmatrix}`,
    choices: ['r(M₁) ≤ r(M₃) ≤ r(M₂)', 'r(M₃) ≤ r(M₁) ≤ r(M₂)', 'r(M₂) ≤ r(M₁) ≤ r(M₃)'], correct: 0,
    solution: ['按单位块做分块消元，三个秩依次为 n+r(−ABC)=n、n+r(AB)、n+r(−(AB)²)。', 'r((AB)²) 不大于 r(AB)，故顺序为 M₁、M₃、M₂。'],
  }),
  exam(2023, '6', {
    chapterId: 'eigenvalues', topicIds: ['eigen-diagonal', 'eigen-definition'],
    prompt: '下列上三角矩阵的参数 a 是实数。它能否相似对角化？',
    expression: tex`A=\begin{pmatrix}1&1&a\\0&2&2\\0&0&2\end{pmatrix}`,
    choices: ['所有 a 都可以', '所有 a 都不可以', '仅当 a=0 时可以'], correct: 1,
    solution: ['特征值 2 的代数重数为 2。A−2I 有两个主元，秩为 2，与 a 无关。', '所以对应特征空间只有一维，无法取得三个线性无关的特征向量。'],
  }),
  exam(2024, '6', {
    chapterId: 'vectors', topicIds: ['vector-independence', 'vector-rank'],
    prompt: '下面矩阵的三列线性相关，但任意两列线性无关。求 (a,b)。',
    expression: tex`M=\begin{pmatrix}a&1&1\\1&1&a\\-1&b&-1\\1&a&1\end{pmatrix}`,
    choices: ['(1,−1)', '(−2,−2)', '(−2,2)'], correct: 2,
    solution: ['若 a=1，第一、三列相同，不合条件。设非平凡组合系数为 p,q,r，前两行相减得 p=r。', '第一、四行得 q=−(a+1)p 且 2p+aq=0，故 a=−2。第三行给 b=2，代回后任意两列确实无关。'],
  }),
  exam(2024, '7', {
    chapterId: 'eigenvalues', topicIds: ['eigen-definition', 'eigen-diagonal'],
    prompt: '三阶矩阵 A 把非零向量 u 映成零，并保持各个与 u 正交的向量。求 A³ 的迹。',
    expression: tex`Au=0,\quad u\ne0,\qquad Av=v\quad(v^{\mathsf T}u=0)`,
    choices: ['2', '5', '8'], correct: 0,
    solution: ['u 的正交补是二维平面，平面上的两个基向量都是特征值 1 的特征向量。', '连同 u 得到一组特征基。A³ 的迹为 0³+1³+1³=2。'],
  }),
  exam(2024, '15', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-definite', 'quadratic-matrix'],
    prompt: '要使下面的双线性不等式对任意两个实二维列向量 u、v 都成立，参数 a 必须取什么范围？',
    expression: tex`A=\begin{pmatrix}a+1&a\\a&a\end{pmatrix},\quad (u^{\mathsf T}Av)^2\le(u^{\mathsf T}Au)(v^{\mathsf T}Av)`,
    choices: ['a>0', 'a≥0', 'a≤0'], correct: 1,
    solution: ['若 a<0，取 u=(0,1)ᵀ、v=(1,−1)ᵀ，两边的二次型值为 a 和 1，右端为负，不等式不成立。', 'a≥0 时，二次型为 x₁²+a(x₁+x₂)²。把它视作两个分量的平方和，用柯西不等式即可。'],
  }),
  exam(2025, '5', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-congruence', 'quadratic-normal'],
    prompt: '找出这个实二次型的正惯性指数。',
    expression: tex`f=x_1^2+2x_1x_2+2x_1x_3`,
    choices: ['2', '0', '1'], correct: 2,
    solution: ['令 s=x₂+x₃，配方得到 (x₁+s)²−s²。', 'x₁+s 与 s 线性无关，可补成可逆的三元坐标变换，所以恰有一个正项。'],
  }),
  exam(2025, '6', {
    chapterId: 'linear-systems', topicIds: ['system-rank', 'system-affine'],
    prompt: 'u、v 线性无关，w 在它们张成的空间内。下面方程的实数解 (x,y,z) 构成什么图形？',
    expression: tex`xu+yv+zw=-u-v`,
    choices: ['空间中的一条直线', '一个平面', '只有一个点'], correct: 0,
    solution: ['系数矩阵有三列、秩为 2。右端显然是前两列的组合，所以一致。', '解集是一维齐次解空间的平移，因而是一条直线。'],
  }),
  exam(2025, '7', {
    chapterId: 'matrices', topicIds: ['matrix-rank'],
    prompt: '三矩阵均为 n 阶并满足秩等式。下面哪条关系一定成立？',
    expression: tex`r(A)+r(B)+r(C)=r(ABC)+2n`,
    choices: ['r(A)=r(B)=r(C)=n', 'r(AB)+n=r(A)+r(B)', 'r(AB)=r(BC)=n'], correct: 1,
    solution: ['由秩不等式 r(ABC)≥r(AB)+r(C)−n≥r(A)+r(B)+r(C)−2n。', '题设使整条链取等号，故 r(AB)=r(A)+r(B)−n。取 A=B=I、C=0 可排除其余说法。'],
  }),
  exam(2026, '5', {
    chapterId: 'matrices', topicIds: ['matrix-inverse', 'matrix-elementary'],
    prompt: 'P 是由单位矩阵换行得到的置换矩阵。下面哪条对所有 P 都成立？',
    expression: tex`P^*\text{ 表示 }P\text{ 的伴随矩阵}`,
    choices: ['P⁻¹=P*', 'P* 一定是置换矩阵', 'P⁻¹ 一定是置换矩阵'], correct: 2,
    solution: ['置换矩阵各行各列恰有一个 1，其列是一组规范正交向量，所以 P⁻¹=Pᵀ。转置仍是置换矩阵。', '若只交换一对行，则 det P=−1，P* = −P⁻¹。前两项在这种情况下都不成立。'],
  }),
  exam(2026, '6', {
    chapterId: 'linear-systems', topicIds: ['system-rank'],
    prompt: 'A 的各列都属于 B 的列空间。对于任意列向量 b，哪条推论总是成立？',
    expression: tex`\operatorname{col}(A)\subseteq\operatorname{col}(B)`,
    choices: ['若 Ax=b 有解，则 Bx=b 也有解', '若 Bx=b 有解，则 Ax=b 也有解', 'Ax=b 与 Bx=b 的解集总相同'], correct: 0,
    solution: ['Ax=b 有解等价于 b 属于 A 的列空间。', '列空间包含关系保证 b 也属于 B 的列空间，但不能反向推出。'],
  }),
  exam(2026, '7', {
    chapterId: 'quadratic-forms', topicIds: ['quadratic-normal', 'quadratic-matrix'],
    prompt: '若 f(x)=−1 的解集是一张圆柱面，判断 a 与 f 在正交变换下的标准形。',
    expression: tex`f=a(x_1^2+x_2^2+x_3^2)+4(x_1x_2+x_1x_3+x_2x_3)`,
    choices: ['a=2，6y₁²', 'a=−4，−6y₁²−6y₂²', 'a=−4，−4y₁²−4y₂²'], correct: 1,
    solution: ['对称矩阵在 (1,1,1) 方向的特征值是 a+4，在其正交补上的特征值是 a−2（两重）。', '圆柱面需要一个自由方向和两个等值非零的负系数，所以令 a+4=0，得到两个 −6，另一个为 0。'],
  }),
]

export const pastExamYears = [...new Set(pastExamQuestions.map(({ source }) => source.year))].sort((a, b) => b - a)
