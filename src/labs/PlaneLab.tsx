import { useId, type ReactNode } from 'react'
import type { Point2 } from '../math/course-labs.ts'

export const colors = ['#8751af', '#176357', '#894b11']
export const plot = ([x, y]: Point2): Point2 => [136 + 29.5 * x, 136 - 29.5 * y]
export const pointText = (values: Point2) => '(' + values.join(', ') + ')'

export function Arrow({ end, index, id }: { end: Point2; index: number; id: string }) {
  const [x, y] = plot(end)
  return end[0] === 0 && end[1] === 0
    ? <circle cx={x} cy={y} r="4" fill={colors[index]} />
    : <line x1="136" y1="136" x2={x} y2={y} stroke={colors[index]} strokeWidth="2.5" markerEnd={'url(#' + id + '-' + index + ')'} />
}

export function PlotLine({ from, to, color, dashed = false }: { from: Point2; to: Point2; color: string; dashed?: boolean }) {
  const [x1, y1] = plot(from)
  const [x2, y2] = plot(to)
  return <line x1={x1} x2={x2} y1={y1} y2={y2} stroke={color} strokeWidth="2.2" strokeDasharray={dashed ? '5 4' : undefined} />
}

export function PlaneLab({ title, description, label, legend, shaded = false, draw, children }: {
  title: string; description: string; label: string; legend: string
  shaded?: boolean; draw: (id: string) => ReactNode; children: ReactNode
}) {
  const id = useId()
  return <section id="experiment" className="lab" aria-labelledby="experiment-title">
    <div className="lab-heading"><div><h2 id="experiment-title">{title}</h2><p>{description}</p></div></div>
    <div className="lab-body">
      <figure className="graph">
        <svg className="course-plane" viewBox="0 0 272 272" role="img" aria-label={label}>
          <defs>
            <clipPath id={id + '-clip'}><rect x="18" y="18" width="236" height="236" /></clipPath>
            {colors.map((color, index) => <marker key={color} id={id + '-' + index} viewBox="0 0 8 8"
              refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill={color} /></marker>)}
          </defs>
          <rect x="18" y="18" width="236" height="236" fill={shaded ? '#dfeade' : '#fff'} stroke="#dce5d7" />
          {[-3, -2, -1, 0, 1, 2, 3].map((n) => {
            const [x, y] = plot([n, n])
            return <g key={n} stroke={n === 0 ? '#8b998b' : '#e6ece1'}>
              <line x1={x} x2={x} y1="18" y2="254" /><line x1="18" x2="254" y1={y} y2={y} />
            </g>
          })}
          <text x="260" y="140">x</text><text x="142" y="12">y</text><text x="123" y="150">O</text>
          <g clipPath={'url(#' + id + '-clip)'}>{draw(id)}</g>
        </svg>
        <figcaption className="course-plot-caption">{legend}</figcaption>
      </figure>
      <div className="course-lab-controls">{children}</div>
    </div>
  </section>
}

export function Presets<Item extends string>({ label, options, selected, onSelect }: {
  label: string; options: readonly Item[]; selected: Item; onSelect: (value: Item) => void
}) {
  return <div className="demo-actions course-presets" role="group" aria-label={label}>
    {options.map((option) => <button key={option} type="button" className="secondary-button"
      aria-pressed={option === selected} onClick={() => onSelect(option)}>{option}</button>)}
  </div>
}
