import { useId, useState } from 'react'
import { Formula } from './Formula.tsx'
import { analyzeTransformation, determinantLatex, identity, presets, unitSquare } from './math/determinant.ts'
import type { MatrixTicks, Point } from './math/determinant.ts'

const entries = ['a', 'b', 'c', 'd'] as const

export function TransformationPlot({ result }: { result: ReturnType<typeof analyzeTransformation> }) {
  const plotId = useId()
  const extent = 4
  const scale = 120 / extent
  const ticks = Array.from({ length: extent * 2 + 1 }, (_, index) => index - extent)
  const x = (value: number) => 215 + value * scale
  const y = (value: number) => 143 - value * scale
  const points = (corners: readonly Point[]) => corners.map(([px, py]) => `${x(px)},${y(py)}`).join(' ')

  return <svg className="plot" viewBox="0 0 430 292" role="img" aria-labelledby={plotId + '-title ' + plotId + '-details'}>
    <title id={plotId + '-title'}>单位正方形与变换后的图形</title>
    <desc id={plotId + '-details'}>
      原图为灰色虚线。变换后两条边向量为 u ({result.u.join(', ')}) 与 v ({result.v.join(', ')})。
    </desc>
    <defs>
      <marker id={plotId + '-u'} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" fill="#6546c3" />
      </marker>
      <marker id={plotId + '-v'} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M0 0 L10 5 L0 10 Z" fill="#087e72" />
      </marker>
    </defs>
    {ticks.map((tick) => <g key={tick} className={tick ? 'plot-grid' : 'plot-axis'}>
      <line x1={x(tick)} x2={x(tick)} y1="17" y2="269" />
      <line y1={y(tick)} y2={y(tick)} x1="64" x2="366" />
      {tick !== 0 && <>
        <text x={x(tick)} y={y(0) + 15} textAnchor="middle">{tick}</text>
        <text x={x(0) - 8} y={y(tick) + 4} textAnchor="end">{tick}</text>
      </>}
    </g>)}
    <text className="axis-label" x="373" y={y(0) + 4}>x</text>
    <text className="axis-label" x={x(0) + 7} y="15">y</text>
    <polygon className="image-shape" data-shape={result.shape} points={points(result.corners)} />
    <polygon className="unit-shape" points={points(unitSquare)} />
    <circle cx={x(0)} cy={y(0)} r={result.shape === 'point' ? 5 : 2.5} fill="#6546c3" />
    {([['u', result.u], ['v', result.v]] as const).map(([name, [px, py]]) => (
      (px !== 0 || py !== 0) && <line key={name} className={`vector-${name}`} x1={x(0)} y1={y(0)}
        x2={x(px)} y2={y(py)} markerEnd={`url(#${plotId}-${name})`} />
    ))}
  </svg>
}

export function DeterminantLab() {
  const [matrix, setMatrix] = useState<MatrixTicks>(presets[0].matrix)
  const result = analyzeTransformation(matrix)
  const orientation = {
    preserved: '定向保留',
    reversed: '定向翻转',
    degenerate: result.shape === 'point' ? '压成一个点' : '压成一条线段',
  }[result.orientation]
  const active = (candidate: MatrixTicks) => candidate.every((value, index) => value === matrix[index])

  function updateEntry(index: number, value: number) {
    setMatrix((previous) => {
      const next: [number, number, number, number] = [...previous]
      next[index] = value
      return next
    })
  }

  return <section className="lab" id="experiment" aria-labelledby="experiment-title">
    <div className="lab-heading">
      <div>
        <h2 id="experiment-title">单位正方形变换</h2>
        <p>改动矩阵的四个元素，在固定比例的坐标系内比较面积和定向。</p>
      </div>
      <button type="button" className="secondary-button" onClick={() => setMatrix(identity)}>↺ 重置为单位矩阵</button>
    </div>
    <div className="lab-body">
      <div className="graph">
        <TransformationPlot result={result} />
        <div className="legend">
          <span><i className="legend-original" />单位正方形</span>
          <span><i className="legend-image" />变换后</span>
          <span><i className="legend-u" />列向量 u</span>
          <span><i className="legend-v" />列向量 v</span>
        </div>
      </div>
      <div className="controls">
        <div className="control-title">变换矩阵 <Formula tex="A" /></div>
        <div className="matrix-controls">
          {entries.map((entry, index) => <label className="matrix-entry" key={entry}>
            <span><var>{entry}</var><output>{matrix[index] / 10}</output></span>
            <input type="range" aria-label={`矩阵元素 ${entry}`} min={-2} max={2} step={0.1}
              value={matrix[index] / 10} onChange={(event) => updateEntry(index, Math.round(event.currentTarget.valueAsNumber * 10))} />
          </label>)}
        </div>
        <div className="presets" aria-label="预设变换">
          {presets.map((preset) => <button key={preset.label} type="button" aria-pressed={active(preset.matrix)}
            onClick={() => setMatrix(preset.matrix)}>{preset.label}</button>)}
        </div>
      </div>
    </div>
    <div className="result-strip" aria-live="polite" aria-atomic="true">
      <div><span>行列式</span><Formula tex={determinantLatex(matrix)} /></div>
      <div><span>面积（原面积为 1）</span><strong data-testid="area">{result.area}</strong></div>
      <div><span>几何结果</span><strong data-testid="orientation">{orientation}</strong></div>
    </div>
  </section>
}
