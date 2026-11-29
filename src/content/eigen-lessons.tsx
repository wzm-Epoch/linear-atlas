import { Formula } from '../Formula.tsx'
import { eigenTopics } from './curriculum.ts'
import { TopicLessons, type LessonSelection } from './TopicLessons.tsx'

const tex = String.raw
const lessons = {
  'eigen-definition': <>
    <p>对于实方阵 A，若存在非零向量 v 使 Av=λv，则 λ 是特征值，v 是对应的特征向量。实数范围内，λ 可以是正、负或零。</p>
    <Formula tex={tex`A v=\lambda v\iff (A-\lambda I)v=0,\qquad v\ne0.`} display />
    <p>先求特征多项式 det(λI−A) 的根，再对每个根解相应齐次方程。特征空间含零向量，特征向量必须非零。λ=0 是特征值当且仅当 A 奇异。</p>
    <p>按代数重数列出全部特征值，允许复根。它们的和等于矩阵的迹，积等于行列式。若 Av=λv，则 A²v=λ²v，推广可得对任意多项式 p，p(A)v=p(λ)v。</p>
    <p>例如 A=diag(2,0)，纵轴非零向量被映为零，对应 λ=0。逆时针旋转 90° 的特征多项式为 λ²+1，因此无实特征值。</p>
  </>,
  'eigen-similarity': <>
    <p>同一线性变换在两组基中的矩阵用相似关系相连。若旧坐标等于 P 乘新坐标，旧矩阵为 A，则新矩阵为</p>
    <Formula tex={tex`B=P^{-1}AP,\qquad \lambda I-B=P^{-1}(\lambda I-A)P.`} display />
    <p>右侧先换到旧坐标、执行旧矩阵、再换回新坐标。由行列式乘法可知特征多项式保持不变，因而特征值及其代数重数相同。相似也保持秩和迹。</p>
    <p>例如 I₂ 和上三角剪切矩阵的特征多项式都是 (λ−1)²，前者的特征空间维数为 2，后者为 1，因此两者不相似。</p>
  </>,
  'eigen-diagonal': <>
    <p>若 n 阶矩阵有 n 个线性无关的实特征向量，把它们按列排为 P，把对应的特征值依次放上 D 的对角线。</p>
    <Formula tex={tex`AP=PD,\qquad P^{-1}AP=D.`} display />
    <p>反过来，等式 P⁻¹AP=D 给出 P 的各列为特征向量。n 个互异实特征值可以保证对角化。若有重根，逐个比较代数重数与特征空间维数，只有每个都匹配且特征多项式在实数域分裂时才可对角化。</p>
    <p>例如剪切矩阵的特征值 1 有二重根，但 A−I 的零空间只有一维。它无法对角化。若可对角化，Aᵏ=PDᵏP⁻¹，可用它计算高次幂。</p>
  </>,
  'eigen-symmetric': <>
    <p>实对称矩阵的特征值均实，属于不同特征值的特征向量互相正交。在同一个特征空间内可对一组基做 Gram–Schmidt 正交规范化。</p>
    <Formula tex={tex`\lambda\,u^\mathsf T v=(Au)^\mathsf T v=u^\mathsf T A v=\mu\,u^\mathsf T v\qquad(\lambda\ne\mu).`} display />
    <p>实对称矩阵拥有一组规范正交的特征基，按列组成 Q，则 QᵀAQ 为对角矩阵，Q⁻¹=Qᵀ。</p>
    <p>例如矩阵两行是 (2,1)、(1,2)，特征值分别为 3 和 1，对应 (1,1)、(1,−1)。分别除以 √2 即得规范正交的列，按同一顺序排对角元。</p>
  </>,
}

export function EigenLessons({ topicId }: LessonSelection) {
  return <TopicLessons topics={eigenTopics} lessons={lessons} topicId={topicId} />
}
