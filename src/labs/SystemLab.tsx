import { useState } from 'react'
import { Formula } from '../Formula.tsx'
import { analyzeSystem2, type Equation2, type Point2 } from '../math/course-labs.ts'
import { PlaneLab, PlotLine, Presets, colors, plot, pointText } from './PlaneLab.tsx'

const tex = String.raw
const examples = {
  相交: [[1, 1, 2], [1, -1, 0]], 平行: [[1, 1, 2], [1, 1, -1]], 重合: [[1, 1, 2], [2, 2, 4]],
  恒等与直线: [[0, 0, 0], [1, 0, -1]], 两个恒等式: [[0, 0, 0], [0, 0, 0]], 矛盾行: [[0, 0, 1], [1, 0, -1]],
} as const

function equationLine([a, b, c]: Equation2): readonly [Point2, Point2] | null {
  if (a === 0 && b === 0) return null
  const pointAt = (value: number): Point2 => Math.abs(b) >= Math.abs(a)
    ? [value, (c - a * value) / b]
    : [(c - b * value) / a, value]
  return [pointAt(-4), pointAt(4)]
}

export function SystemLab() {
  const [example, setExample] = useState<keyof typeof examples>('相交')
  const [first, second] = examples[example]
  const result = analyzeSystem2(first, second)
  const intersection = result.kind === 'unique' ? plot(result.point) : null
  const summary = result.kind === 'unique' ? '唯一解 ' + pointText(result.point)
    : { none: '无解', plane: '无穷多解，整个平面', line: '无穷多解，一条直线' }[result.kind]

  return <PlaneLab title="两条方程的公共解" description="切换例子，对照图中的公共部分与两种秩。"
    label={summary} shaded={result.kind === 'plane'}
    legend="紫色实线是第一式，绿色虚线是第二式。恒等式覆盖整个平面，矛盾式没有对应点。"
    draw={() => <>
      {[first, second].map((equation, index) => {
        const line = equationLine(equation)
        return line && <PlotLine key={index} from={line[0]} to={line[1]} color={colors[index]} dashed={index === 1} />
      })}
      {intersection && <circle cx={intersection[0]} cy={intersection[1]} r="4.5" fill={colors[2]} />}
    </>}>
    <Presets label="方程组情形" options={['相交', '平行', '重合', '恒等与直线', '两个恒等式', '矛盾行']} selected={example} onSelect={setExample} />
    <div className="composition-result" aria-live="polite">
      <Formula tex={tex`[A\mid b]=\left(\begin{array}{cc|c}${first.join('&')}\\${second.join('&')}\end{array}\right)`} display />
      <p>系数矩阵秩 {result.rank}，增广矩阵秩 {result.augmentedRank}。{summary}。</p>
    </div>
    <button type="button" className="secondary-button" onClick={() => setExample('相交')}>重置</button>
  </PlaneLab>
}
