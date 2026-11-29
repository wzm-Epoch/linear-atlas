import { useState } from 'react'
import { Formula } from './Formula.tsx'
import {
  cofactorTerm, matrixIndices, permutations, permutationTerm,
  type Matrix3, type MatrixIndex,
} from './math/determinant-expansion.ts'

const definitionExample: Matrix3 = [[1, 2, 0], [3, 0, 4], [0, 5, 6]]
const expansionExample: Matrix3 = [[2, 0, 1], [3, 4, 0], [0, 5, 6]]
const factorTex = (factor: number) => factor < 0 ? '(' + factor + ')' : String(factor)

export function PermutationTable() {
  const [selected, setSelected] = useState(2)
  const permutation = permutations[selected]
  const terms = permutations.map((order) => permutationTerm(definitionExample, order))
  const { inversions, sign, factors, value } = terms[selected]
  const sum = terms.reduce((total, term) => total + term.value, 0)

  return <div className="lesson-demo">
    <h3>选一组列下标</h3>
    <p>每行只选一个元素，列下标按行序读取。切换排列，观察高亮位置和这一项的符号。</p>
    <div className="demo-actions" role="group" aria-label="列下标排列">
      {permutations.map((order, index) => <button className="secondary-button" type="button"
        key={order.join(',')} aria-pressed={selected === index} onClick={() => setSelected(index)}>
        {order.map((column) => column + 1).join('，')}
      </button>)}
    </div>
    <div className="demo-split">
      <table className="matrix-grid" aria-label="三阶矩阵"><tbody>
        {definitionExample.map((row, i) => <tr key={i}>{row.map((entry, j) => {
          const chosen = permutation[i] === j
          return <td key={j} className={chosen ? 'matrix-selected' : ''}>{entry}{chosen && <span className="sr-only">，已选</span>}</td>
        })}</tr>)}
      </tbody></table>
      <div aria-live="polite">
        <p>逆序数 <strong>{inversions}</strong>，排列符号 <strong>{sign === 1 ? '+' : '−'}</strong>。</p>
        <Formula tex={String.raw`(${sign})\cdot ${factors.map(factorTex).join(String.raw`\cdot `)}=${value}`} display />
        <p>把六项相加，这个行列式等于 <strong>{sum}</strong>。</p>
      </div>
    </div>
  </div>
}

export function CofactorTable() {
  const [row, setRow] = useState<MatrixIndex>(1)
  const [column, setColumn] = useState<MatrixIndex>(0)
  const [axis, setAxis] = useState<'row' | 'column'>('row')
  const { submatrix, entry, sign, minor, cofactor, value } = cofactorTerm(expansionExample, row, column)
  const terms = matrixIndices.map((index) => axis === 'row'
    ? cofactorTerm(expansionExample, row, index)
    : cofactorTerm(expansionExample, index, column))
  const sum = terms.reduce((total, term) => total + term.value, 0)
  const position = String(row + 1) + String(column + 1)
  const [[a, b], [c, d]] = submatrix

  return <div className="lesson-demo">
    <h3>点选元素，找出余子式</h3>
    <p>每格左上角是棋盘符号。点选一格，浅色格是删掉该元素所在行列后留下的子矩阵。</p>
    <div className="demo-split">
      <table className="matrix-grid" aria-label="代数余子式矩阵"><tbody>
        {matrixIndices.map((i) => <tr key={i}>{matrixIndices.map((j) => {
          const chosen = i === row && j === column
          const retained = i !== row && j !== column
          const cellSign = (i + j) % 2 === 0 ? '+' : '−'
          return <td key={j}><button type="button" aria-pressed={chosen}
            className={chosen ? 'matrix-selected' : retained ? 'matrix-retained' : ''}
            aria-label={'第 ' + (i + 1) + ' 行第 ' + (j + 1) + ' 列，元素 ' + expansionExample[i][j] + '，符号 ' + cellSign}
            onClick={() => { setRow(i); setColumn(j) }}>
            <small aria-hidden="true">{cellSign}</small>{expansionExample[i][j]}
          </button></td>
        })}</tr>)}
      </tbody></table>
      <div aria-live="polite">
        <Formula tex={String.raw`M_{${position}}=\begin{vmatrix}${a}&${b}\\${c}&${d}\end{vmatrix}=${minor}`} display />
        <Formula tex={String.raw`C_{${position}}=(${sign})\cdot ${factorTex(minor)}=${cofactor}`} display />
        <Formula tex={String.raw`a_{${position}}C_{${position}}=${entry}\cdot ${factorTex(cofactor)}=${value}`} display />
      </div>
    </div>
    <div className="demo-actions" role="group" aria-label="展开方向">
      <button className="secondary-button" type="button" aria-pressed={axis === 'row'} onClick={() => setAxis('row')}>按选中行展开</button>
      <button className="secondary-button" type="button" aria-pressed={axis === 'column'} onClick={() => setAxis('column')}>按选中列展开</button>
    </div>
    <div aria-live="polite">
      <p>{axis === 'row' ? '第 ' + (row + 1) + ' 行' : '第 ' + (column + 1) + ' 列'}的三个展开项之和</p>
      <Formula tex={String.raw`\det A=${terms.map(({ value: term }) => factorTex(term)).join('+')}=${sum}`} display />
    </div>
  </div>
}
