import { Formula } from '../Formula.tsx'
import { systemTopics } from './curriculum.ts'
import { TopicLessons, type LessonSelection } from './TopicLessons.tsx'
import { KernelLesson } from './kernel-lesson.tsx'

const tex = String.raw
const lessons = {
  'system-elimination': <>
    <p>线性方程组 Ax=b 由系数矩阵 A、未知列 x、常数列 b 组成。b=0 时为齐次方程组。把右端拼到 A 后面，得到增广矩阵 [A|b]。</p>
    <p>交换方程、一式乘非零常数、把一式的倍数加到另一式，都会保持解集。对应的行操作必须施加到整条增广行。</p>
    <Formula tex={tex`\left(\begin{array}{cc|c}1&1&2\\1&-1&0\end{array}\right)
 \xrightarrow{R_2\gets R_2-R_1}\left(\begin{array}{cc|c}1&1&2\\0&-2&-2\end{array}\right).`} display />
    <p>第二行给 y=1，回代得 x=1。只改左边会失去方程的等价性。先把未知量按统一顺序排好，再消元找主元。</p>
  </>,
  'system-rank': <>
    <p>Ax=b 存在解，当且仅当 b 在 A 的列空间内。若不在，增广会新添一个独立列。对 n 个未知量，完整的秩判据是</p>
    <Formula tex={tex`\begin{aligned}
r(A)<r([A\mid b])&\ \Rightarrow\ \text{无解},\\
r(A)=r([A\mid b])=n&\ \Rightarrow\ \text{唯一解},\\
r(A)=r([A\mid b])<n&\ \Rightarrow\ \text{无穷多解}.
\end{aligned}`} display />
    <p>例如 x+y=2 和 2x+2y=4 重合，两秩均为 1。把第二式右端改成 3，消元出现矛盾行，两秩分别为 1 和 2。含参题须先分出可能导致主元为零的参数，避免直接除以含参式。</p>
  </>,
  'system-kernel': <KernelLesson />,
  'system-affine': <>
    <p>当 Ax=b 有一个特解 x₀，所有解都能写成这个特解加一个齐次解。任意解减去 x₀，右端相减变为零，反过来加上任一齐次解仍满足原方程。</p>
    <Formula tex={tex`A x_0=b\quad\Longrightarrow\quad \{x:Ax=b\}=x_0+\ker A.`} display />
    <p>例如 x+y=2 可选 x₀=(2,0)ᵀ，通解为 (2,0)ᵀ+t(−1,1)ᵀ。同一非齐次方程的两个解相加通常给 2b。若 b≠0，有解时得到的是零空间的平移，原点不在其中。</p>
    <p>若题目给了多个非齐次解，先作差制造齐次解，再判断这些差向量能否组成基础解系。</p>
  </>,
  'system-cramer': <>
    <p>当 A 是 n 阶方阵且行列式非零，Ax=b 有唯一解。记 Aᵢ 为把 A 的第 i 列替换成 b 后的矩阵，则</p>
    <Formula tex={tex`x_i=\frac{\det A_i}{\det A},\qquad \det A\ne 0.`} display />
    <p>因为 b 是 A 各列以 xⱼ 为系数的组合。对第 i 列按线性性展开，除 j=i 外都会产生重复列，剩下 xᵢdet A。</p>
    <p>用 x+y=2、x−y=0 验证，分母及两个分子均为 −2，两变量均为 1。若 det A=0，应改用秩或消元，它能区分无解与无穷多解。</p>
  </>,
}

export function SystemLessons({ topicId }: LessonSelection) {
  return <TopicLessons topics={systemTopics} lessons={lessons} topicId={topicId} />
}
