import { useState } from 'react'
import { Formula } from '../Formula.tsx'
import { rotatedQuadratic, type Point2 } from '../math/course-labs.ts'
import { PlaneLab, PlotLine, Presets, colors, plot } from './PlaneLab.tsx'

const tex = String.raw
const forms = {
  正定: { diagonal: [2, 1], levels: [1, 4] }, 半正定: { diagonal: [2, 0], levels: [1, 4] },
  负定: { diagonal: [-2, -1], levels: [-1, -4] }, 不定: { diagonal: [2, -1], levels: [1, -1] },
  零型: { diagonal: [0, 0], levels: [] },
} as const

function contour([a, b]: Point2, level: number) {
  const sample = (start: number, end: number, fn: (t: number) => Point2) =>
    Array.from({ length: 101 }, (_, i) => fn(start + (end - start) * i / 100))
  if (b === 0) {
    return [-1, 1].map((sign): Point2[] => [[sign * Math.sqrt(level / a), -7], [sign * Math.sqrt(level / a), 7]])
  }
  if (a * b > 0) return [sample(0, 2 * Math.PI, (t) => [Math.sqrt(level / a) * Math.cos(t), Math.sqrt(level / b) * Math.sin(t)])]
  return [-1, 1].map((sign) => sample(-7, 7, (t) => level > 0
    ? [sign * Math.sqrt((level - b * t * t) / a), t]
    : [t, sign * Math.sqrt((level - a * t * t) / b)]))
}

const round = (value: number) => Number(value.toFixed(2))

export function QuadraticLab() {
  const [form, setForm] = useState<keyof typeof forms>('正定')
  const [degrees, setDegrees] = useState(30)
  const angle = degrees * Math.PI / 180
  const { diagonal, levels } = forms[form]
  const [a, b, , d] = rotatedQuadratic(diagonal, angle)
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const rotate = ([x, y]: Point2): Point2 => [c * x - s * y, s * x + c * y]

  return <PlaneLab title="旋转二次型的主轴" description="切换特征值的符号，再旋转主轴。观察等高线和矩阵元素。"
    label={form + '，主轴旋转 ' + degrees + ' 度'} shaded={form === '零型'}
    legend={levels.length ? '紫色实线 Q = ' + levels[0] + '，绿色虚线 Q = ' + levels[1] + '，灰色虚线为主轴。' : 'Q = 0 的点覆盖整个平面。'}
    draw={() => <>
      {levels.length > 0 && <>
        <PlotLine from={rotate([-6, 0])} to={rotate([6, 0])} color="#637367" dashed />
        <PlotLine from={rotate([0, -6])} to={rotate([0, 6])} color="#637367" dashed />
      </>}
      {levels.flatMap((level, colorIndex) => contour(diagonal, level).map((branch, index) =>
        <polyline key={level + '-' + index} points={branch.map((p) => plot(rotate(p)).join(',')).join(' ')}
          fill="none" stroke={colors[colorIndex]} strokeWidth="2.2" strokeDasharray={colorIndex ? '5 3' : undefined} />))}
    </>}>
    <Presets label="二次型类别" options={['正定', '半正定', '负定', '不定', '零型']} selected={form} onSelect={setForm} />
    <label className="course-range">主轴角度 <span className="range-value" aria-hidden="true">{degrees}°</span><input type="range" min="-90" max="90" step="5"
      value={degrees} aria-valuetext={degrees + ' 度'} onChange={(event) => setDegrees(event.target.valueAsNumber)} /></label>
    <div className="composition-result" aria-live="polite">
      <Formula tex={tex`A\approx\begin{pmatrix}${round(a)}&${round(b)}\\${round(b)}&${round(d)}\end{pmatrix},
        \quad D=\operatorname{diag}(${diagonal.join(',')})`} display />
      <p>矩阵元素保留至多两位小数。xy 项系数约为 {round(2 * b)}，等于两个非对角元素之和。</p>
    </div>
    <button type="button" className="secondary-button" onClick={() => { setForm('正定'); setDegrees(30) }}>重置</button>
  </PlaneLab>
}
