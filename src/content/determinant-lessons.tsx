import type { ReactNode } from 'react'
import { CofactorTable, PermutationTable } from '../DeterminantTables.tsx'
import { Formula } from '../Formula.tsx'
import { chapterPath } from '../site.ts'
import { determinantTopics, practiceAnchor } from './curriculum.ts'
import { determinantExamReference } from './determinant-questions.ts'

const tex = String.raw
const body: Record<(typeof determinantTopics)[number]['id'], ReactNode> = {
  'det-definition': <>
    <p>二阶时两项就能算出行列式。到了三阶，先问每项应该取哪些元素，再问这一项应该加还是减。</p>
    <h3>从排列定义行列式</h3>
    <p>设 <Formula tex={tex`A=(a_{ij})\in\mathbb R^{n\times n},\ n\ge1`} />。记 <Formula tex="S_n" /> 为 1 到 n 的所有排列。
      排列 <Formula tex={tex`(\sigma(1),\dots,\sigma(n))`} /> 的逆序数 <Formula tex={tex`\operatorname{inv}(\sigma)`} /> 是满足
      {' '}<Formula tex={tex`i<j,\ \sigma(i)>\sigma(j)`} /> 的下标对数。</p>
    <Formula tex={tex`\det A=\sum_{\sigma\in S_n}(-1)^{\operatorname{inv}(\sigma)}\prod_{i=1}^{n}a_{i,\sigma(i)}.`} display />
    <p>每项恰好取每行、每列各一个元素。二阶只有 <Formula tex="(1,2)" /> 和 <Formula tex="(2,1)" />，逆序数为 0 和 1，代入就得到
      {' '}<Formula tex={tex`a_{11}a_{22}-a_{12}a_{21}`} />。一阶只有一个元素，所以 <Formula tex={tex`\det(a_{11})=a_{11}`} />。</p>
    <PermutationTable />
    <h3>例子与反例</h3>
    <p>上图中只有排列 (1,3,2) 和 (2,1,3) 的乘积非零。两者各有一个逆序，得到 −20 − 36 = −56。
      例如 <Formula tex={tex`a_{11}a_{21}a_{32}`} /> 在第一列取了两次，无法作为定义中的一项。</p>
    <h3>考研怎么用</h3>
    <p>题目问某一项的符号时，按行号排好元素再读列号。要求直接算高阶行列式时，先找零元素或三角结构，避免逐项枚举。</p>
  </>,
  'det-properties': <>
    <p>想把一行的元素消成零时，先判断这个操作怎样影响行列式。行与列遵循相同规则，操作都在同一个方阵内进行。</p>
    <h3>三种初等行操作</h3>
    <ul>
      <li>交换两行，行列式乘 −1。</li>
      <li>一行乘以非零常数 k，行列式乘 k。若直接把一行置零，行列式为零。</li>
      <li>把一行的 k 倍加到另一行，行列式不变。</li>
    </ul>
    <p>交换两行使定义中对应排列的奇偶性翻转，因此行列式变号。行列式对固定的单行是线性的，两行相同时为零。
      所以倍加产生的附加项含两条相同的行，值为零。
      同理，零行或两行成比例时结果为零。转置把排列换成逆排列，奇偶性保留，所以 <Formula tex={tex`\det A^\mathsf{T}=\det A`} />。
      上三角矩阵中，任何非恒等排列都会选中至少一个主对角线下方的零，下三角可由转置得到同样结论。</p>
    <Formula tex={tex`\det A=\prod_{i=1}^n a_{ii}\quad(A\text{ 为上三角或下三角矩阵}).`} display />
    <div className="lesson-demo">
      <h3>预测操作后的行列式</h3>
      <p>原矩阵第二行减去第一行的 2 倍可化成上三角，对角元素为 1、1、3，因此原值为 3。展开下列操作，核对你的判断。每项都从原矩阵出发。</p>
      <Formula tex={tex`A=\begin{pmatrix}1&2&0\\2&5&1\\0&0&3\end{pmatrix}`} display />
      <details className="lesson-step"><summary>交换第 1、2 行</summary>
        <Formula tex={tex`\begin{vmatrix}2&5&1\\1&2&0\\0&0&3\end{vmatrix}=3(2\cdot2-5)=-3`} display /></details>
      <details className="lesson-step"><summary>把第 2 行乘 2</summary>
        <Formula tex={tex`\begin{vmatrix}1&2&0\\4&10&2\\0&0&3\end{vmatrix}=3(10-2\cdot4)=6`} display /></details>
      <details className="lesson-step"><summary>把第 1 行的 −2 倍加到第 2 行</summary>
        <Formula tex={tex`\begin{vmatrix}1&2&0\\0&1&1\\0&0&3\end{vmatrix}=1\cdot1\cdot3=3`} display /></details>
    </div>
    <h3>考研怎么用</h3>
    <p>遇到「已知行列式」并给出新的行或列时，逐次记录倍率。上例说明把一行乘 2 通常会改变行列式。
      若整张 n 阶矩阵乘 k，相当于 n 行分别乘 k，故 <Formula tex={tex`\det(kA)=k^n\det A`} />。</p>
  </>,
  'det-expansion': <>
    <p>当某行或某列有多个零，可以只算少数几个低阶行列式。先定位「删哪行哪列」，再核对元素位置的符号。</p>
    <h3>余子式与代数余子式</h3>
    <p>对 n ≥ 2 的实方阵，删掉第 i 行和第 j 列，剩下的方阵保持原行列顺序。其行列式记作余子式
      {' '}<Formula tex="M_{ij}" />。代数余子式为 <Formula tex={tex`C_{ij}=(-1)^{i+j}M_{ij}`} />，下标从 1 起算。</p>
    <Formula tex={tex`\det A=\sum_{j=1}^{n}a_{ij}C_{ij}\quad(i\text{ 固定}),\qquad
      \det A=\sum_{i=1}^{n}a_{ij}C_{ij}\quad(j\text{ 固定}).`} display />
    <p>从排列定义出发，先把选中同一行同一元素的项归在一起。把该元素移到左上角共需 i−1 次相邻换行和 j−1 次相邻换列。
      展开剩余乘积，就得到棋盘符号和对应的余子式。按列的结论可对转置矩阵应用按行公式得到。</p>
    <CofactorTable />
    <h3>例子、反例与题型</h3>
    <p>按上图第 2 行展开，第 1 格的余子式是 −5、代数余子式是 5，所以贡献 15。第 2 格贡献 48，第 3 格贡献 0，总和为 63。
      即使元素为零，对应余子式也可能非零，例如上图第 1 行第 2 列的余子式是 18。</p>
    <p>优先选零最多的一行或一列，展开时整式沿同一行或列取齐，零元素对应的乘积可跳过。</p>
    <p>若用另一行的元素配这一行的代数余子式，结果为零。以上图第 1 行配第 2 行为例，得到
      {' '}<Formula tex={tex`2\cdot5+0\cdot12+1\cdot(-10)=0`} />。
      这相当于用第 1 行替换第 2 行后再展开，此时两行相同。</p>
  </>,
  'det-calculation': <>
    <p>计算前先看结构。有稀疏行列就降阶，有合适的非零主元就用倍加消元。目标是减少乘积并保留原行列式的符号和倍率。</p>
    <h3>含参计算用不依赖参数的主元</h3>
    <p>设 t 为实数。首项为零时先换行，再用固定的非零主元消元。点开每步，检查行列式是否乘了额外因子。</p>
    <div className="lesson-demo">
      <Formula tex={tex`A(t)=\begin{pmatrix}0&2&1\\1&1&0\\2&3&t\end{pmatrix}`} display />
      <details className="lesson-step"><summary>第 1 步 · 互换前两行</summary>
        <Formula tex={tex`\det A(t)=-\begin{vmatrix}1&1&0\\0&2&1\\2&3&t\end{vmatrix}`} display /></details>
      <details className="lesson-step"><summary>第 2 步 · 消去第三行的第一个元素</summary>
        <Formula tex={tex`R_3\gets R_3-2R_1,\qquad \det A(t)=-\begin{vmatrix}1&1&0\\0&2&1\\0&1&t\end{vmatrix}`} display /></details>
      <details className="lesson-step"><summary>第 3 步 · 化为上三角并计算</summary>
        <Formula tex={tex`R_3\gets R_3-\tfrac12R_2,\qquad \det A(t)=-1\cdot2\cdot(t-\tfrac12)=1-2t.`} display /></details>
    </div>
    <h3>用降阶复算</h3>
    <p>按原矩阵第 3 列展开，第二项为零，另外两项分别为 1 和 −2t，也得到
      {' '}<Formula tex={tex`\det A(t)=1-2t`} />。令其为零得 <Formula tex={tex`t=\tfrac12`} />，回代后上三角矩阵的最后一个对角元为零。</p>
    <h3>易错点与题型</h3>
    <p>含参题中若一步除以 t，就只覆盖 t ≠ 0 的情形。例如把 <Formula tex={tex`\operatorname{diag}(t,1,1)`} /> 第一行除以 t，
      会跳过正好使行列式为零的参数。遇到可能为零的系数，优先换主元、用展开式，或把参数为零的情形单独处理。</p>
    <p><a href={chapterPath('determinants', '#' + determinantExamReference.id)}>练习真题中的四阶行列式</a></p>
  </>,
}

export function DeterminantLessons({ topicId }: { topicId?: string }) {
  return determinantTopics.filter(({ id }) => !topicId || id === topicId).map(({ id, number, title }) => <section className="reading topic-reading" key={id}
    id={id} aria-labelledby={id + '-title'}>
    {!topicId && <p className="eyebrow">{number}</p>}
    <h2 id={id + '-title'}>{topicId ? '概念与解法' : title}</h2>
    {body[id]}
    <a className="practice-link" href={'#' + practiceAnchor(id)}>做本节练习 <span aria-hidden="true">→</span></a>
  </section>)
}
