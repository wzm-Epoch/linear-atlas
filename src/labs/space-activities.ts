import type { Point3, SpatialShape } from './SpaceViewport.tsx'

const purple = '#75419c'
const green = '#198679'
const focus = '#8b4d18'
const neutral = '#9ba99a'
const origin: Point3 = [0, 0, 0]
type Example = { equation: string; result: string; shapes: readonly SpatialShape[] }

const line = (from: Point3, to: Point3, color = purple): SpatialShape => ({ kind: 'line', from, to, color })
const point = (point: Point3, color = focus): SpatialShape => ({ kind: 'point', point, color })
const plane = (corners: [Point3, Point3, Point3, Point3], color = purple): SpatialShape => ({ kind: 'plane', corners, color })

function rectangle(name: 'x' | 'y' | 'z', at: number, color = purple) {
  const corners = [[-1.8, -1.8], [1.8, -1.8], [1.8, 1.8], [-1.8, 1.8]] as const
  const vertices = corners.map(([a, b]): Point3 => name === 'x' ? [at, a, b] : name === 'y' ? [a, at, b] : [a, b, at])
  const [a, b, c, d] = vertices
  return [plane([a, b, c, d], color), ...vertices.map((from, i) => line(from, vertices[(i + 1) % 4], color))]
}

const basisPreview = (vectors: readonly Point3[]) => vectors.flatMap((v, i) => [
  line(origin, v, [purple, green, focus][i]), point(v, [purple, green, focus][i]),
])

const vectorExamples = {
  直线: {
    equation: String.raw`\operatorname{span}\{(1,1,0),(2,2,0),(0,0,0)\}`,
    shapes: [line([-2, -2, 0], [2, 2, 0], focus), ...basisPreview([[1, 1, 0], [2, 2, 0], origin])],
    result: '秩为 1。两条非零列同向，所有组合沿 x=y、z=0 的直线。',
  },
  平面: {
    equation: String.raw`\operatorname{span}\{(1,0,0),(0,1,0),(1,1,0)\}`,
    shapes: [...rectangle('z', 0), ...basisPreview([[1, 0, 0], [0, 1, 0], [1, 1, 0]])],
    result: '秩为 2。前两列独立，第三列是它们的和，张成 z=0 的平面。',
  },
  空间: {
    equation: String.raw`\operatorname{span}\{(1,0,0),(0,1,0),(0,0,1)\}`,
    shapes: basisPreview([[1, 0, 0], [0, 1, 0], [0, 0, 1]]),
    result: '秩为 3。三列是三条轴的单位方向，张成整个三维空间。',
  },
} satisfies Record<string, Example>

const systemExamples = {
  交于直线: {
    equation: String.raw`x=1,\quad y=1`,
    shapes: [...rectangle('x', 1), ...rectangle('y', 1, green), line([1, 1, -2.2], [1, 1, 2.2], focus)],
    result: '系数秩与增广秩均为 2。公共解是 (1,1,t)，t 可取任意实数。',
  },
  交于一点: {
    equation: String.raw`x=1,\quad y=1,\quad z=1`,
    shapes: [...rectangle('x', 1), ...rectangle('y', 1, green), ...rectangle('z', 1, '#416db1'), point([1, 1, 1])],
    result: '系数秩与增广秩均为 3。唯一公共解是 (1,1,1)。',
  },
  两面重合: {
    equation: String.raw`x=1,\quad 2x=2`,
    shapes: rectangle('x', 1),
    result: '系数秩与增广秩均为 1。公共解是整个 x=1 的平面。',
  },
  平行无解: {
    equation: String.raw`x=1,\quad x=-1`,
    shapes: [...rectangle('x', 1), ...rectangle('x', -1, green)],
    result: '系数秩为 1，增广秩为 2。两个平面平行且没有公共点。',
  },
} satisfies Record<string, Example>

const cube: Point3[] = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]]
const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]] as const
const original = edges.map(([a, b]) => line(cube[a], cube[b], neutral))

function cubeExample(diagonal: Point3, result: string): Example {
  const transformed = cube.map(([x, y, z]): Point3 => [x * diagonal[0], y * diagonal[1], z * diagonal[2]])
  const nonzero = diagonal.filter((value) => value !== 0).length
  const uniqueEdges = new Map<string, SpatialShape>()
  for (const [i, j] of edges) {
    const a = transformed[i]
    const b = transformed[j]
    if (a.every((value, index) => value === b[index])) continue
    const key = [a.join(','), b.join(',')].sort().join('|')
    uniqueEdges.set(key, line(a, b))
  }
  return {
    equation: String.raw`A=\operatorname{diag}(${diagonal.join(',')}),\qquad \det A=${diagonal.reduce((product, value) => product * value, 1)}`,
    shapes: [...original, ...(nonzero ? uniqueEdges.values() : [point(origin, purple)])],
    result,
  }
}

const determinantExamples = {
  放大: cubeExample([2, 1, 1], '秩为 3，体积为 2，定向保持。'),
  反射: cubeExample([-1, 1, 1], '秩为 3，体积为 1，定向翻转。'),
  压成面: cubeExample([1, 1, 0], '秩为 2，像是 z=0 平面内的正方形，体积为 0。'),
  压成线: cubeExample([1, 0, 0], '秩为 1，像是 x 轴上的单位线段，体积为 0。'),
  压成点: cubeExample([0, 0, 0], '秩为 0，像只含原点，体积为 0。'),
}

export const spaceActivities = {
  vectors: { title: '三维向量张成', legend: '彩色线段的圆点标出原向量端点。半透明方片只标示无限平面的一部分。', examples: vectorExamples },
  systems: { title: '三维平面的公共解', legend: '方片是无限平面的局部。棕色线或点表示公共解。', examples: systemExamples },
  determinants: { title: '单位立方体与体积', legend: '浅灰线框为原立方体，紫色为它的像。', examples: determinantExamples },
} satisfies Record<string, { title: string; legend: string; examples: Record<string, Example> }>

export type SpaceActivity = keyof typeof spaceActivities
