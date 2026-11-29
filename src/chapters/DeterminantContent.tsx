import { determinantLesson, practiceAnchor } from '../content/curriculum.ts'
import { DeterminantLessons } from '../content/determinant-lessons.tsx'
import { DeterminantLab } from '../DeterminantLab.tsx'
import { Formula } from '../Formula.tsx'
import { SpaceActivityPanel } from '../labs/SpaceActivityPanel.tsx'

export function DeterminantContent({ topicId }: { topicId?: string }) {
  if (topicId && topicId !== determinantLesson.id) return <DeterminantLessons topicId={topicId} />
  return <>
    <DeterminantLab />
    <section id="theory" className="reading" aria-labelledby="theory-title">
      <p className="eyebrow">概念与推导</p>
      <h2 id="theory-title">{determinantLesson.title}</h2>
      <p>把正方形想成由两条边围出的区域。矩阵分别移动这两条边，移动后的边就是矩阵的两列。
        两条边撑出的面积给出缩放倍数，边的排列顺序决定定向。整个图形可以倾斜，同时保持面积。</p>
      <h3>严格定义</h3>
      <p>对任意实二阶方阵，下列标量定义为它的行列式。</p>
      <Formula tex={String.raw`A=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad \det A=ad-bc.`} display />
      <p>令 <Formula tex={String.raw`T(x)=Ax`} />，基向量的像分别是
        {' '}<Formula tex={String.raw`u=(a,c)^\mathsf{T}`} /> 和 <Formula tex={String.raw`v=(b,d)^\mathsf{T}`} />。
        由于线性性，按顺序排列的顶点像为 <Formula tex={String.raw`0,u,u+v,v`} />。
        对这四个点应用有向面积公式，只有连接两个非原点顶点的两项可能非零。它们都等于 <Formula tex="ad-bc" />，再除以 2 得有向面积
        {' '}<Formula tex="ad-bc" />。通常所说的面积是 <Formula tex={String.raw`|\det A|`} />。</p>
      <div className="explanation-grid">
        <div><h3>例子 · 同面积也能变形</h3><p>等面积剪切预设对应矩阵
          {' '}<Formula tex={String.raw`\begin{pmatrix}1&1\\0&1\end{pmatrix}`} />。
          行列式为 1，正方形变成斜的平行四边形，面积和定向均保留。</p></div>
        <div><h3>反例 · 负号描述定向</h3><p>沿 y 轴反射的矩阵为
          {' '}<Formula tex={String.raw`\begin{pmatrix}-1&0\\0&1\end{pmatrix}`} />。
          行列式为 −1，像的面积仍为 1，顶点遍历由逆时针变为顺时针。</p></div>
      </div>
      <h3>性质与考研用途</h3>
      <p>对实二阶方阵，<Formula tex={String.raw`\det A\ne 0`} /> 等价于两列线性无关、变换可逆。
        在计算题中可直接用 <Formula tex="ad-bc" />。遇到含参不可逆问题，可以令行列式等于零，再回代核对。
        对同阶方阵，<Formula tex={String.raw`\det(AB)=\det A\,\det B`} />，可用于处理变换复合。</p>
      <h3>易错点</h3>
      <ul>
        <li>面积用绝对值。行列式为零时，图形退化，像的二维定向不再定义。</li>
        <li>矩阵乘列向量时读取两列，第一列是第一条基向量的像。交换两列会改变行列式符号。</li>
        <li>行列式为零时，像可能是线段，也可能是点。把四个元素都设成 0 可以看到后一种情形。</li>
      </ul>
      <p className="reference">延伸阅读 <a href={determinantLesson.sourceRef}>David Austin, Determinants §3.4</a></p>
      <a className="practice-link" href={'#' + practiceAnchor(determinantLesson.id)}>做几何练习 <span aria-hidden="true">→</span></a>
    </section>
    {!topicId && <><DeterminantLessons /><SpaceActivityPanel name="determinants" /></>}
  </>
}
