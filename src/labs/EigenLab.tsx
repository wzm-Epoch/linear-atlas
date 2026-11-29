import { useState } from 'react'
import { Formula } from '../Formula.tsx'
import { analyzeEigenvector2, type Point2 } from '../math/course-labs.ts'
import { Arrow, PlaneLab, Presets, pointText } from './PlaneLab.tsx'

const tex = String.raw
const examples = {
  反向伸缩: { matrix: [-1, 0, 0, 2], note: '两个特征值分别为 −1 和 2。' },
  压扁: { matrix: [2, 0, 0, 0], note: '纵轴上的非零向量映到零，对应特征值 0。' },
  '旋转 90°': { matrix: [0, -1, 1, 0], note: '任意非零实向量都旋转 90°，没有实特征方向。' },
  剪切重根: { matrix: [1, 1, 0, 1], note: '特征值 1 是二重根，特征空间只有横轴这一维。' },
} as const
const directions: readonly Point2[] = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]

export function EigenLab() {
  const [example, setExample] = useState<keyof typeof examples>('反向伸缩')
  const [direction, setDirection] = useState(0)
  const v = directions[direction]
  const { matrix, note } = examples[example]
  const [a, b, c, d] = matrix
  const { image, eigenvalue } = analyzeEigenvector2(matrix, v)

  return <PlaneLab title="寻找特征方向" description="选择矩阵并转动非零向量，观察变换前后的关系。"
    label={'原向量 ' + pointText(v) + '，变换结果 ' + pointText(image)}
    legend="紫色为原向量，绿色为变换结果。绿色圆点在原点时，表示结果是零向量。"
    draw={(id) => <><Arrow end={image} index={1} id={id} /><Arrow end={v} index={0} id={id} /></>}>
    <Presets label="选择变换矩阵" options={['反向伸缩', '压扁', '旋转 90°', '剪切重根']} selected={example} onSelect={setExample} />
    <label className="course-range">原向量角度 <span className="range-value" aria-hidden="true">{direction * 45}°</span><input type="range" min="0" max="7"
      value={direction} aria-valuetext={direction * 45 + ' 度'} onChange={(event) => setDirection(event.target.valueAsNumber)} /></label>
    <div className="composition-result" aria-live="polite">
      <Formula tex={tex`A=\begin{pmatrix}${a}&${b}\\${c}&${d}\end{pmatrix}`} display />
      <p>v = {pointText(v)}，Av = {pointText(image)}。{eigenvalue === null ? '当前方向不是特征方向。' : '当前向量满足 Av = λv，λ = ' + eigenvalue + '。'}</p>
      <p>{note}</p>
    </div>
    <button type="button" className="secondary-button" onClick={() => { setExample('反向伸缩'); setDirection(0) }}>重置</button>
  </PlaneLab>
}
