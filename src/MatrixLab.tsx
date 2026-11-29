import { useState } from 'react'
import { TransformationPlot } from './DeterminantLab.tsx'
import { Formula } from './Formula.tsx'
import { applyMatrix2, multiply2, type Matrix2 } from './math/matrix.ts'
import { analyzeTransformation } from './math/determinant.ts'

const shear: Matrix2 = [1, 1, 0, 1]
const scale: Matrix2 = [2, 0, 0, 1]

function matrixTex([a, b, c, d]: Matrix2) {
  return String.raw`\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`
}

function plotData([a, b, c, d]: Matrix2) {
  return analyzeTransformation([a * 10, b * 10, c * 10, d * 10])
}

export function MatrixLab() {
  const [order, setOrder] = useState<'AB' | 'BA'>('AB')
  const [first, second] = order === 'AB' ? [scale, shear] : [shear, scale]
  const [firstLabel, secondLabel] = order === 'AB' ? ['B', 'A'] : ['A', 'B']
  const product = multiply2(second, first)
  const intermediate = applyMatrix2(first, [1, 1])
  const final = applyMatrix2(product, [1, 1])

  return <section className="lab" id="experiment" aria-labelledby="experiment-title">
    <div className="lab-heading">
      <div>
        <h2 id="experiment-title">矩阵复合实验</h2>
        <p>A 水平剪切，B 把横坐标加倍。切换乘法顺序，比较两步变换的结果。</p>
      </div>
      <div className="demo-actions matrix-order" role="group" aria-label="矩阵乘法顺序">
        <button type="button" className="secondary-button" aria-pressed={order === 'AB'} onClick={() => setOrder('AB')}>AB</button>
        <button type="button" className="secondary-button" aria-pressed={order === 'BA'} onClick={() => setOrder('BA')}>BA</button>
      </div>
    </div>
    <div className="composition-matrices">
      <Formula tex={String.raw`A=${matrixTex(shear)}\qquad B=${matrixTex(scale)}`} display />
      <p>灰色虚线表示原单位正方形，紫色边界表示变换后的图形，两图使用相同比例。</p>
    </div>
    <div className="composition-steps">
      <figure className="graph">
        <figcaption>第一步 · 先作用 {firstLabel}</figcaption>
        <TransformationPlot result={plotData(first)} />
      </figure>
      <figure className="graph">
        <figcaption>第二步 · 再作用 {secondLabel}</figcaption>
        <TransformationPlot result={plotData(product)} />
      </figure>
    </div>
    <div className="composition-result" aria-live="polite">
      <Formula tex={String.raw`${order}=${matrixTex(product)}`} display />
      <p>右上角从 (1, 1) 移到 ({intermediate.join(', ')})，最终到达 ({final.join(', ')})。</p>
    </div>
  </section>
}
