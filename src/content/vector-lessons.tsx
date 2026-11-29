import { Formula } from '../Formula.tsx'
import { vectorTopics } from './curriculum.ts'
import { TopicLessons, type LessonSelection } from './TopicLessons.tsx'

const tex = String.raw
const lessons = {
  'vector-span': <>
    <p>设同一实向量空间中的向量为 α₁,…,αₛ。给每个向量选一个实数系数，再相加，结果叫线性组合。所有组合构成这组向量的张成空间。</p>
    <Formula tex={tex`\operatorname{span}\{\alpha_1,\dots,\alpha_s\}=\{A c:c\in\mathbb R^s\},\qquad A=[\alpha_1\ \cdots\ \alpha_s].`} display />
    <p>向量 b 能由这一组表示，当且仅当 Ac=b 有解，即增广前后的秩相同。已有一个表示时，系数唯一当且仅当 Ac=0 只有零解。</p>
    <p>例如 (2,1) = 1.5(1,1) + 0.5(1,−1)。换成 (1,1)、(2,2)，每个组合的两个分量都相等，所以 (2,1) 无法表示，而 (3,3) 有无穷多种表示。</p>
  </>,
  'vector-independence': <>
    <p>若存在一组不全为零的系数使线性组合为零，向量组线性相关。若只有全零系数能做到，就是线性无关。</p>
    <Formula tex={tex`A c=0\text{ 只有零解}\iff r(A)=s\qquad(A\text{ 有 }s\text{ 列}).`} display />
    <p>消元时数主元。若恰好是 n 个 n 维向量，也可用非零行列式判断。含零向量的组一定相关，n 维空间里多于 n 个向量也一定相关。</p>
    <p>例如 e₁、e₂、e₁+e₂ 两两不成比例，但整个向量组相关，因为第三个等于前两个的和。相关组中至少有一个向量可由其余表示。</p>
  </>,
  'vector-rank': <>
    <p>极大线性无关组是原向量组中的无关子组，加入任意一个剩余向量都会相关。它可以表示原组全部向量，否则还能再加入一个向量。</p>
    <Formula tex={tex`r(\alpha_1,\dots,\alpha_s)=r([\alpha_1\ \cdots\ \alpha_s])=\dim\operatorname{span}\{\alpha_1,\dots,\alpha_s\}.`} display />
    <p>把原列并成矩阵做行消元，按主元列的下标从原矩阵取列。行消元会改变列的坐标，但保留列间的线性关系。矩阵的行向量组也有相同的秩，因为转置不改变秩。</p>
    <p>例如 e₁、2e₁、e₂ 的秩是 2，可取 e₁ 和 e₂，也可取 2e₁ 和 e₂。若两组能互相线性表示，就称为等价。两组同秩仍可能张成不同空间，比如单独的 e₁ 和单独的 e₂。</p>
  </>,
  'vector-basis': <>
    <p>实向量空间对加法和实数数乘封闭。一个非空的实向量子集是子空间，当且仅当对任意两成员的线性组合仍封闭。</p>
    <p>基是一组张成该空间的线性无关向量。维数是任一基所含向量的个数。基有顺序，向量的坐标按此顺序记录唯一的展开系数。</p>
    <Formula tex={tex`x=c_1b_1+\cdots+c_kb_k,\qquad [x]_B=(c_1,\dots,c_k)^\mathsf T.`} display />
    <p>例如平面 x+y+z=0 的一组基是 (1,0,−1)、(0,1,−1)，维数为 2。(2,3,−5) 的坐标为 (2,3)。平面 x+y+z=1 不含零向量，无法成为子空间。零子空间的基为空组，维数是零。</p>
  </>,
  'vector-change': <>
    <p>设 B、C 是同一 k 维空间的两组有序基，把基向量按列写在各自的矩阵里。记 B=CP。P 的第 j 列是 bⱼ 在 C 中的坐标。</p>
    <Formula tex={tex`B=CP,\qquad x=B[x]_B=C P[x]_B,\qquad [x]_C=P[x]_B,\quad [x]_B=P^{-1}[x]_C.`} display />
    <p>实验里 C 是标准基，B 的列为 (1,1)、(1,−1)。用 P 乘 (1.5,0.5) 得到标准坐标 (2,1)，用 P 的逆能换回去。</p>
    <p>解题先写明 P 的列是什么，再代入 x 的两种展开式。若两列共线，无法构成平面的基，也就没有相应的坐标变换逆矩阵。</p>
  </>,
  'vector-orthogonal': <>
    <p>实向量的内积是对应分量乘积之和。两个向量的内积为零时正交。互相正交且各自非零的一组向量必线性无关，因为对线性关系逐个取内积会迫使每个系数为零。</p>
    <p>从线性无关组出发，逐个减去在之前已构造的单位向量上的投影，再除以所得向量的长度。</p>
    <Formula tex={tex`w_j=v_j-\sum_{i<j}\langle v_j,q_i\rangle q_i,\qquad q_j=\frac{w_j}{\lVert w_j\rVert}.`} display />
    <p>例如从 (1,0)、(1,1) 得到单位向量 (1,0)、(0,1)。若把第二个输入换成 (2,0)，相减得零，无法归一化。规范正交基中的坐标是与各基向量的内积。</p>
    <p>实方阵 Q 的列规范正交，当且仅当 QᵀQ=I，此时 Q⁻¹=Qᵀ。列规范正交的长方形矩阵没有通常意义下的双侧逆。</p>
  </>,
}

export function VectorLessons({ topicId }: LessonSelection) {
  return <TopicLessons topics={vectorTopics} lessons={lessons} topicId={topicId} />
}
