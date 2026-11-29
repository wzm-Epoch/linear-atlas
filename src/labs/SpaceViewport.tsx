import { useEffect, useRef, useState } from 'react'
import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Group, LineBasicMaterial, LineSegments, Mesh,
  MeshBasicMaterial, OrthographicCamera, Scene, SphereGeometry, Vector3, WebGLRenderer,
} from 'three'

export type Point3 = readonly [number, number, number]
export type SpatialShape =
  | { kind: 'line'; from: Point3; to: Point3; color: string }
  | { kind: 'plane'; corners: readonly [Point3, Point3, Point3, Point3]; color: string }
  | { kind: 'point'; point: Point3; color: string }

const axes: readonly SpatialShape[] = [
  { kind: 'line', from: [-2.4, 0, 0], to: [2.4, 0, 0], color: '#ad5241' },
  { kind: 'line', from: [0, -2.4, 0], to: [0, 2.4, 0], color: '#41835b' },
  { kind: 'line', from: [0, 0, -2.4], to: [0, 0, 2.4], color: '#416db1' },
]

function putShape(group: Group, shape: SpatialShape) {
  if (shape.kind === 'line') {
    const geometry = new BufferGeometry().setFromPoints([new Vector3(...shape.from), new Vector3(...shape.to)])
    group.add(new LineSegments(geometry, new LineBasicMaterial({ color: shape.color })))
    return
  }
  if (shape.kind === 'point') {
    const object = new Mesh(new SphereGeometry(0.09, 12, 8), new MeshBasicMaterial({ color: shape.color }))
    object.position.set(...shape.point)
    group.add(object)
    return
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(shape.corners.flat(), 3))
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  group.add(new Mesh(geometry, new MeshBasicMaterial({
    color: shape.color, side: DoubleSide, transparent: true, opacity: 0.25, depthWrite: false,
  })))
}

type View = {
  scene: Scene
  camera: OrthographicCamera
  render: () => void
}

export function SpaceViewport({ label, shapes, azimuth, elevation }: {
  label: string; shapes: readonly SpatialShape[]; azimuth: number; elevation: number
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef<View | null>(null)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const context = element.getContext('webgl2', { antialias: true, alpha: false })
    if (!context) { setUnavailable(true); return }

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ canvas: element, context })
    } catch {
      setUnavailable(true)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    const scene = new Scene()
    scene.background = new Color('#f7faf3')
    const camera = new OrthographicCamera(-3.5, 3.5, 3.5, -3.5, 0.1, 25)
    camera.up.set(0, 0, 1)
    const render = () => { renderer.render(scene, camera) }
    view.current = { scene, camera, render }

    function resize(target: HTMLCanvasElement) {
      const width = target.clientWidth
      const height = target.clientHeight
      if (!width || !height) return
      const horizontal = 3.5 * width / height
      camera.left = -horizontal
      camera.right = horizontal
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      render()
    }
    function lost(event: Event) { event.preventDefault(); setUnavailable(true) }
    const restored = () => { setUnavailable(false); requestAnimationFrame(() => resize(element)) }

    const observer = new ResizeObserver(() => resize(element))
    observer.observe(element)
    element.addEventListener('webglcontextlost', lost)
    element.addEventListener('webglcontextrestored', restored)
    return () => {
      view.current = null
      observer.disconnect()
      element.removeEventListener('webglcontextlost', lost)
      element.removeEventListener('webglcontextrestored', restored)
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    const current = view.current
    if (!current) return
    const group = new Group()
    for (const shape of [...axes, ...shapes]) putShape(group, shape)
    current.scene.add(group)
    current.render()
    return () => {
      current.scene.remove(group)
      for (const object of group.children) {
        if (object instanceof Mesh || object instanceof LineSegments) {
          object.geometry.dispose()
          object.material.dispose()
        }
      }
    }
  }, [shapes])

  useEffect(() => {
    const current = view.current
    if (!current) return
    const a = azimuth * Math.PI / 180
    const e = elevation * Math.PI / 180
    current.camera.position.set(8 * Math.cos(a) * Math.cos(e), 8 * Math.sin(a) * Math.cos(e), 8 * Math.sin(e))
    current.camera.lookAt(0, 0, 0)
    current.render()
  }, [azimuth, elevation])

  return <div className="space-viewport">
    <canvas ref={canvas} role="img" aria-label={label} hidden={unavailable} />
    {unavailable && <p role="status">当前浏览器无法绘制三维视图。下方仍可查看矩阵、解集及结论。</p>}
  </div>
}
