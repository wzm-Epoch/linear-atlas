import { useState } from 'react'
import { Formula } from '../Formula.tsx'
import { basisCoordinates, type Point2 } from '../math/course-labs.ts'
import { Arrow, PlaneLab, PlotLine, Presets, colors, pointText } from './PlaneLab.tsx'

const tex = String.raw
const bases = { 标准基: [[1, 0], [0, 1]], 对角方向基: [[1, 1], [1, -1]], 共线向量: [[1, 1], [2, 2]] } as const

export function VectorLab() {
  const [basis, setBasis] = useState<keyof typeof bases>('对角方向基')
  const [x, setX] = useState(2)
  const [y, setY] = useState(1)
  const target: Point2 = [x, y]
  const [u, v] = bases[basis]
  const weights = basisCoordinates(u, v, target)
  const firstTerm: Point2 | null = weights && [weights[0] * u[0], weights[0] * u[1]]

  return <PlaneLab title="换基与向量表示" description="移动目标向量，再切换基。比较箭头位置与坐标。"
    label={'目标向量 ' + pointText(target) + '，基候选 ' + pointText(u) + ' 和 ' + pointText(v)}
    legend="紫色为第一列，绿色为第二列，棕色为目标向量。虚线显示两项相加或退化后的张成直线。"
    draw={(id) => <>
      {firstTerm ? <>
        <PlotLine from={[0, 0]} to={firstTerm} color={colors[2]} dashed />
        <PlotLine from={firstTerm} to={target} color={colors[2]} dashed />
      </> : <PlotLine from={[-4, -4]} to={[4, 4]} color={colors[0]} dashed />}
      <Arrow end={v} index={1} id={id} /><Arrow end={u} index={0} id={id} /><Arrow end={target} index={2} id={id} />
    </>}>
    <Presets label="选择向量组" options={['标准基', '对角方向基', '共线向量']} selected={basis} onSelect={setBasis} />
    <label className="course-range">目标横坐标 <span className="range-value" aria-hidden="true">{x}</span><input type="range" min="-3" max="3" value={x} onChange={(event) => setX(event.target.valueAsNumber)} /></label>
    <label className="course-range">目标纵坐标 <span className="range-value" aria-hidden="true">{y}</span><input type="range" min="-3" max="3" value={y} onChange={(event) => setY(event.target.valueAsNumber)} /></label>
    <div className="composition-result" aria-live="polite">
      <Formula tex={tex`[u\ v]=\begin{pmatrix}${u[0]}&${v[0]}\\${u[1]}&${v[1]}\end{pmatrix}`} display />
      {weights ? <p>标准坐标 {pointText(target)}。所选基中的坐标为 {pointText(weights)}，张成整个平面。</p>
        : <p>两列张成直线 y = x，无法定义平面坐标。{x === y ? '目标在直线上，有无穷多种线性表示。' : '目标在线外，无法用这两列表示。'}</p>}
    </div>
    <button type="button" className="secondary-button" onClick={() => { setBasis('对角方向基'); setX(2); setY(1) }}>重置</button>
  </PlaneLab>
}
