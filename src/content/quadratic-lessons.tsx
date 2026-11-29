import { Formula } from '../Formula.tsx'
import { quadraticTopics } from './curriculum.ts'
import { TopicLessons, type LessonSelection } from './TopicLessons.tsx'

const tex = String.raw
const lessons = {
  'quadratic-matrix': <>
    <p>实二次型是关于变量的二次齐次多项式。它可以唯一写成 xᵀAx，其中 A 为实对称矩阵。对角元就是平方项系数，交叉项系数是对应非对角元的两倍。</p>
    <Formula tex={tex`f(x_1,x_2)=2x_1^2+6x_1x_2-x_2^2,\qquad A=\begin{pmatrix}2&3\\3&-1\end{pmatrix}.`} display />
    <p>展开 xᵀAx 时，交叉项由 a₁₂x₁x₂ 与 a₂₁x₂x₁ 共同提供。误把两个非对角元都填为 6 会给出系数 12。</p>
    <p>二次型的秩定义为对应对称矩阵的秩。上例矩阵的行列式为 −11，因此秩为 2。</p>
  </>,
  'quadratic-congruence': <>
    <p>可逆换元 x=Cy 把二次型矩阵 A 变为 CᵀAC，两矩阵称为合同。Cᵀ 来自左侧的 xᵀ，所以一般不能换成 C⁻¹。</p>
    <Formula tex={tex`x^\mathsf T A x=y^\mathsf T(C^\mathsf T AC)y,\qquad \det C\ne0.`} display />
    <p>实对称矩阵在合同变换下，化成对角形式后的正、负、零项数目保持不变，这就是惯性定理。同阶实对称矩阵具有相同的三类计数，当且仅当它们合同。</p>
    <p>例如 C=diag(2,1) 把 I₂ 合同变为 diag(4,1)。两者都具有两个正方向，但特征值发生变化，不相似。若 C 正交，则 Cᵀ=C⁻¹，同一次换元也给出相似关系。</p>
  </>,
  'quadratic-normal': <>
    <p>只含平方项的对角二次型称为标准形。再对非零平方项的变量缩放，使系数成为 +1 或 −1，可得规范形。零系数保留。</p>
    <p>x_1^2+4x_1x_2+x_2^2=(x_1+2x_2)^2-3x_2^2.</p>
    <p>取 y₁=x₁+2x₂、y₂=√3 x₂，变换可逆，规范形是 y₁²−y₂²。若剩余式没有平方项但有交叉项，可先用和差变量引出平方项，如 4xy=(x+y)²−(x−y)²。</p>
    <p>使用正交变换时，以对称矩阵的规范正交特征向量构造 Q，令 x=Qy，标准形的对角系数就是对应特征值。</p>
  </>,
  'quadratic-definite': <>
    <p>实对称 A 正定，当且仅当对每个非零 x 都有 xᵀAx&gt;0。等价条件包括特征值全正，以及自然顺序下各阶顺序主子式全部为正。</p>
    <Formula tex={tex`A=\begin{pmatrix}1&t\\t&2\end{pmatrix}\text{ 正定}\iff 1>0,\ \ 2-t^2>0\iff |t|<\sqrt{2}.`} display />
    <p>端点处可配方得到 (x₁+t x₂)²，因此为半正定。参数再向外移动，取 x₁=−t x₂ 得负值，取 x₂=0 且 x₁≠0 又得正值，所以为不定型。</p>
    <p>例如 −I₂ 的行列式为正，但第一阶顺序主子式为负，二次型负定。半正定可查特征值均非负，单将正定的顺序主子式条件改成非负会误判，例如 diag(0,−1)。</p>
  </>,
}

export function QuadraticLessons({ topicId }: LessonSelection) {
  return <TopicLessons topics={quadraticTopics} lessons={lessons} topicId={topicId} />
}
