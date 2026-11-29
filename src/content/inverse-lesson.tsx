import { Formula } from '../Formula.tsx'
import { SampleExperiment } from './SampleExperiment.tsx'

const tex = String.raw

export function InverseLesson() {
  return <>
    <h3>本节目标</h3>
    <ul>
      <li>用行列式或主元判断方阵可逆，并说明含参题里要排除的值。</li>
      <li>用伴随矩阵和行变换求逆，最后把结果乘回原矩阵。</li>
      <li>在乘积和矩阵等式里辨认求逆次序及左、右乘的位置。</li>
    </ul>
    <h3>30 秒诊断</h3>
    <p>一个二阶矩阵的第二行恰好是第一行的两倍。它的两行都有非零元素，能否保证有逆？</p>
    <details className="lesson-step"><summary>查看诊断解析</summary>
      <p>不能。把第一行的两倍从第二行减去，会得到全零行。矩阵至多只有一个主元，行列式为零。</p>
    </details>
    <h3>问题情境</h3>
    <p>有两种原料，用两台传感器读出它们的混合量。若读数分别是 x+y 和 2x+2y，两台传感器只是以不同刻度测同一件事。
      输入 (1,2) 与 (2,1) 都会得到读数 (3,6)，所以没办法仅凭读数还原原料量。如果第二台改测 x−y，那么两个独立读数就足以还原输入。
      逆矩阵把这套还原规则统一写成一次矩阵乘法。</p>
    <h3>直觉与边界</h3>
    <p>把矩阵看作对平面做变形。例如剪切能够用反方向的剪切撤销，而把平面压到一条直线会让不同输入重合。
      更高维也一样。只要存在一个非零向量 v 被送到零向量，就有输入 u 和 u+v 映到同一点。方阵压缩掉的维度无法通过事后再乘另一个矩阵找回来。</p>
    <h3>严格定义</h3>
    <p>对实数域上的 n 阶方阵 A，若同阶方阵 B 满足 <Formula tex={tex`AB=BA=I_n`} />，则称 A 可逆，记 <Formula tex={tex`B=A^{-1}`} />。
      由结合律，两组逆 B、C 满足 <Formula tex="B=B(AC)=(BA)C=C" />，所以逆唯一。
      对方阵，存在逆、行列式非零、满秩和每列都有主元彼此等价。矩形矩阵只可能有单侧逆，本节的判据针对方阵。</p>
    <Formula tex={tex`AA^*=A^*A=(\det A)I_n,\qquad A^{-1}=\frac{A^*}{\det A}\quad(\det A\ne0).`} display />
    <p>伴随矩阵 A* 是代数余子式矩阵的转置，一阶情形的空子式记作 1。
      乘积的对角元来自同行展开，非对角元来自用另一行替换展开行后得到的重复行行列式，因而为零。</p>
    <h3>例题</h3>
    <h4>例 1 · 用消元求逆并验算</h4>
    <p>令 A 的两行为 (1,2) 和 (1,3)。将单位矩阵放在右侧，每一步操作同时施加在两个块上。</p>
    <Formula tex={tex`\left(\begin{array}{cc|cc}1&2&1&0\\1&3&0&1\end{array}\right)
      \xrightarrow{R_2-R_1}\left(\begin{array}{cc|cc}1&2&1&0\\0&1&-1&1\end{array}\right)
      \xrightarrow{R_1-2R_2}\left(\begin{array}{cc|cc}1&0&3&-2\\0&1&-1&1\end{array}\right).`} display />
    <p>左块为单位矩阵时，右块两行为 (3,−2) 和 (−1,1)。乘回去的四项为 3−2、−2+2、3−3、−2+3，恰好组成单位矩阵。</p>
    <h4>例 2 · 三阶含参求逆</h4>
    <Formula tex={tex`A_t=\begin{pmatrix}1&1&0\\0&t&1\\0&0&2\end{pmatrix}.`} display />
    <p>上三角矩阵的行列式为 2t，先分出 t=0 的不可逆情形。对 t≠0，从最后一行向前解方程 Ax=b。
      第三行给 x₃=b₃/2，第二行给 x₂=b₂/t−b₃/(2t)，第一行给 x₁=b₁−b₂/t+b₃/(2t)。按 b₁、b₂、b₃ 的系数写出：</p>
    <Formula tex={tex`A_t^{-1}=\begin{pmatrix}1&-1/t&1/(2t)\\0&1/t&-1/(2t)\\0&0&1/2\end{pmatrix}\quad(t\ne0).`} display />
    <p>将三行表达式代回，分别得到 x₁+x₂=b₁、tx₂+x₃=b₂、2x₃=b₃。若 t=0，向量 (−1,1,0)ᵀ 被送到零，验证了不可逆。</p>
    <h3>反例与易错点</h3>
    <ol>
      <li><strong>伴随矩阵非零仍可能不可逆。</strong> 二阶全 1 矩阵的伴随矩阵对角元为 1、非对角元为 −1，
        而行列式为零。先验分母，再用伴随公式。</li>
      <li><strong>乘积求逆要倒序。</strong> 取剪切矩阵 S 的两行为 (1,1)、(0,1)，取缩放 D=diag(2,1)。
        SD 的右上元是 1，所以其逆的右上元是 −1/2。照原顺序算 S⁻¹D⁻¹ 会得到 −1。改用 D⁻¹S⁻¹，乘积才能逐项消去。</li>
    </ol>
    <h3 id="lesson-experiment">实验 · 一步消元看主元</h3>
    <p>先预测左块的第二个主元，再核对。比较三例行列式的符号，最后用零解方向解释奇异例里为何不能恢复输入。</p>
    <SampleExperiment label="求逆实验矩阵" cases={[
      { label: '第二行为 (1, 3)', input: tex`[A\mid I]=\left(\begin{array}{cc|cc}1&2&1&0\\1&3&0&1\end{array}\right)`,
        output: tex`R_2\gets R_2-R_1:\quad\left(\begin{array}{cc|cc}1&2&1&0\\0&1&-1&1\end{array}\right)`,
        explanation: '第二个主元是 1，行列式为 1，可以继续把左块化为单位矩阵。' },
      { label: '第二行为 (1, 2)', input: tex`[A\mid I]=\left(\begin{array}{cc|cc}1&2&1&0\\1&2&0&1\end{array}\right)`,
        output: tex`R_2\gets R_2-R_1:\quad\left(\begin{array}{cc|cc}1&2&1&0\\0&0&-1&1\end{array}\right)`,
        explanation: '左块少了第二个主元，行列式为零。向量 (−2,1)ᵀ 与零向量的像相同。' },
      { label: '第二行为 (1, 1)', input: tex`[A\mid I]=\left(\begin{array}{cc|cc}1&2&1&0\\1&1&0&1\end{array}\right)`,
        output: tex`R_2\gets R_2-R_1:\quad\left(\begin{array}{cc|cc}1&2&1&0\\0&-1&-1&1\end{array}\right)`,
        explanation: '第二个主元是 −1，行列式也是 −1。负主元仍可做消元，矩阵依然可逆。' },
    ]} />
    <h3>考研题型与方法</h3>
    <ol>
      <li><strong>问参数范围。</strong> 写出行列式或消元主元，确定零点，再分别写出可逆和奇异的情形。含参因子没分支前不要做除法。</li>
      <li><strong>只问逆的一个元素。</strong> 用伴随矩阵的转置对应到原矩阵的代数余子式。若问题给出一整列，也可解 Ax=eⱼ。</li>
      <li><strong>等式中夹着未知矩阵。</strong> 已知可逆的 P、Q 时，从 PAQ=I 出发，在正确侧消去，再写 A=P⁻¹Q⁻¹。把结果代入等式比仅核对尺寸更可靠。</li>
    </ol>
    <h3>小结与分层练习</h3>
    <p>先判可逆，再选消元、伴随公式或解指定右端项。遇到矩阵乘积和矩阵等式，先在纸上标明操作的顺序和左右侧。</p>
  </>
}
