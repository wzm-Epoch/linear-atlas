import type { ReactNode } from 'react'
import { Formula } from '../Formula.tsx'
import { chapterPath } from '../site.ts'
import { matrixTopics } from './curriculum.ts'
import { TopicLessons, type LessonSelection } from './TopicLessons.tsx'
import { matrixExamReference } from './matrix-questions.ts'
import { InverseLesson } from './inverse-lesson.tsx'

const tex = String.raw
const lessons: Record<(typeof matrixTopics)[number]['id'], ReactNode> = {
  'matrix-types': <>
    <p>把几个线性式的系数按行放在一起，输入量对应列，输出量对应行。这样只看矩阵的形状，就能判断它接受几个输入、产生几个输出。</p>
    <h3>行、列与元素</h3>
    <p>m 行 n 列的实数表称为实矩阵，记为 <Formula tex={tex`A=(a_{ij})_{m\times n}`} />。元素
      {' '}<Formula tex="a_{ij}" /> 位于第 i 行、第 j 列。两个矩阵相等要求行列数相同且对应元素都相等。</p>
    <Formula tex={tex`A=\begin{pmatrix}1&2&0\\0&3&4\end{pmatrix}\in\mathbb R^{2\times3},\qquad a_{23}=4.`} display />
    <h3>常见方阵</h3>
    <ul>
      <li>行数等于列数时叫方阵。对角矩阵的非主对角元素均为 0。数量矩阵形如 kI，取 k=1 得到单位矩阵。</li>
      <li>上三角矩阵的主对角线下方为 0，下三角矩阵的主对角线上方为 0。对角元可以为 0。</li>
      <li>实对称矩阵满足 <Formula tex={tex`a_{ij}=a_{ji}`} />。实反对称矩阵满足 <Formula tex={tex`a_{ij}=-a_{ji}`} />，因此取 i=j 可得对角元全为 0。</li>
    </ul>
    <p>例如 <Formula tex={tex`\begin{pmatrix}1&2\\0&3\end{pmatrix}`} /> 是上三角矩阵，因两个非对角元素不等，它既非对角矩阵，也非对称矩阵。遇到题目给出「矩阵相等」，先核对维数，再逐项列条件。</p>
  </>,
  'matrix-operations': <>
    <p>矩阵加法合并同型系数表，数乘统一调整倍率，矩阵乘法把两个变换串起来。因此加法检查大小是否完全相同，乘法检查相邻的维数。</p>
    <h3>运算和尺寸</h3>
    <p>同型矩阵的和满足 <Formula tex={tex`(A+B)_{ij}=a_{ij}+b_{ij}`} />，数乘满足
      {' '}<Formula tex={tex`(kA)_{ij}=ka_{ij}`} />。若 A 为 m×n、B 为 n×p，乘积 AB 为 m×p。</p>
    <Formula tex={tex`(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj},\qquad (A^\mathsf T)_{ji}=a_{ij}.`} display />
    <p>转置时行列对换，对乘积有 <Formula tex={tex`(AB)^\mathsf T=B^\mathsf T A^\mathsf T`} />，因为原来的行乘列在转置后对应另一端的列和行。矩阵乘法有结合律、分配律。对方阵，A 的正整数幂按重复乘法定义，约定零次幂为单位矩阵。对同阶方阵，还有 <Formula tex={tex`\det(AB)=\det A\,\det B`} />。</p>
    <h3>例子与反例</h3>
    <p>实验中 <Formula tex={tex`AB(1,1)^\mathsf T=(3,1)^\mathsf T`} />，而 <Formula tex={tex`BA(1,1)^\mathsf T=(4,1)^\mathsf T`} />。即使 AB 和 BA 都有定义，结果也可能不同。对列向量，ABx 先算 Bx。</p>
    <p>常考维数、指定元素和转置次序。用两矩阵乘积求某一列时，也可以把左矩阵直接作用到右矩阵的这一列。</p>
    <p><a href={chapterPath('matrices', '#experiment')}>打开复合实验</a></p>
  </>,
  'matrix-inverse': <InverseLesson />,
  'matrix-elementary': <>
    <p>把每一步行列操作写成矩阵乘法，就能追踪操作顺序，也能通过乘逆矩阵撤销某一步。</p>
    <h3>初等矩阵与等价</h3>
    <p>初等变换包括交换两行（列）、一行（列）乘非零常数，以及把一行（列）的倍数加到另一行（列）。
      对适当阶数的单位矩阵施加一次初等行变换，得到初等矩阵 E。左乘 EA 实施同样的行变换。初等矩阵可逆，逆矩阵对应逆操作。</p>
    <Formula tex={tex`E=\begin{pmatrix}1&0\\2&1\end{pmatrix},\quad EA:\ R_2\gets R_2+2R_1,\qquad AE:\ C_1\gets C_1+2C_2.`} display />
    <p>右乘时，把 E 同样看作对单位矩阵做一次相应的列变换。从上式可见，E 的第 1 列为 (1,2)ᵀ，所以 AE 的第 1 列等于 A 的第 1 列加第 2 列的 2 倍。</p>
    <p>同型矩阵能通过初等行、列变换互相化出时称为等价，等价于存在适当阶数的可逆矩阵 P、Q 使
      {' '}<Formula tex="B=PAQ" />。例如单位矩阵和它的非零倍数等价，行列式数值一般会变。</p>
    <h3>考研怎么用</h3>
    <p>把题中的操作写成左乘或右乘方程，再按两侧的位置求逆。例如复合关系 <Formula tex="PAQ=I" /> 给出
      {' '}<Formula tex={tex`A=P^{-1}Q^{-1}`} />。</p>
    <p><a href={chapterPath('matrices', '#' + matrixExamReference.id)}>练习真题中的初等矩阵</a></p>
  </>,
  'matrix-rank': <>
    <p>秩告诉我们一个矩阵能留下多少独立信息。例如把一行变成另一行的两倍，新的行就没有带来独立信息。</p>
    <h3>定义与判定</h3>
    <p>从 A 选 r 行和 r 列得到的 r 阶子方阵，其行列式叫 r 阶子式。矩阵的秩是非零子式的最大阶数，零矩阵的秩为零。
      秩也等于最大线性无关列数。初等行、列变换不改变秩，可用行阶梯形矩阵的主元个数求秩。同型矩阵可化为相同的标准形
      {' '}<Formula tex={tex`\begin{pmatrix}I_r&0\\0&0\end{pmatrix}`} /> 当且仅当二者同秩，因此同型同秩等价。</p>
    <details className="lesson-step"><summary>消元判断 t 取何值时降秩</summary>
      <Formula tex={tex`\begin{pmatrix}1&2&0\\0&1&1\\1&3&t\end{pmatrix}
        \xrightarrow{R_3-R_1-R_2}\begin{pmatrix}1&2&0\\0&1&1\\0&0&t-1\end{pmatrix}`} display />
      <p>前两个主元恒为 1。t=1 时秩为 2，其余情况下有第三个主元，秩为 3。</p>
    </details>
    <Formula tex={tex`r(AB)\le \min\{r(A),r(B)\}.`} display />
    <p>AB 的每一列都是 A 的列的线性组合，得到对 r(A) 的上界。转置后同理可得对 r(B) 的上界。如果 B 可逆，
      {' '}<Formula tex={tex`A=(AB)B^{-1}`} /> 给出反向不等式，于是 r(AB)=r(A)。左乘可逆矩阵同理。</p>
    <p>反例是 <Formula tex={tex`A=\operatorname{diag}(1,0),\ B=\operatorname{diag}(0,1)`} />。各自的秩为 1，乘积的秩却为 0。
      在含参题里，用固定主元先消元。如果需要除以含参式，先检查它为零的情况。单看方阵行列式为 0，只能断定秩小于阶数。</p>
  </>,
  'matrix-blocks': <>
    <p>遇到单位块、零块或重复出现的子矩阵，可以先按块算，再把结果拼起来。块本身仍是矩阵，乘法次序和尺寸约束依然有效。</p>
    <h3>分块何时能按块计算</h3>
    <p>分块加法要求两矩阵的分割一致。分块乘法要求左矩阵的列分割和右矩阵的行分割逐段匹配。
      把逐元素的乘法求和按公共分割分组，就得到分块公式：</p>
    <Formula tex={tex`C=AB,\qquad C_{ij}=\sum_k A_{ik}B_{kj}.`} display />
    <p>分块转置既交换块的位置，也转置每个块。对于块对角矩阵，如果对角上的方块均可逆，整体的逆矩阵由各块的逆按原位置组成。</p>
    <h3>例子与反例</h3>
    <p>设 u 为 2×1 列，a 是非零实数。单位块保留前两个坐标，右上块表示第三个坐标对前两个的贡献。</p>
    <Formula tex={tex`M=\begin{pmatrix}I_2&u\\0&a\end{pmatrix},\qquad
      M^{-1}=\begin{pmatrix}I_2&-u/a\\0&1/a\end{pmatrix}.`} display />
    <p>按块相乘，右上块为 <Formula tex={tex`-u/a+u/a=0`} />，左上和右下分别为 I₂ 和 1。作为反例，即使两矩阵总体维数允许相乘，若左侧按 1、2 划分列、右侧按 2、1 划分行，也得先重新分块才能使用上述公式。</p>
  </>,
}

export function MatrixLessons({ topicId }: LessonSelection) {
  return <TopicLessons topics={matrixTopics} lessons={lessons} topicId={topicId} />
}
