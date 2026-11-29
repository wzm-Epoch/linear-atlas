import { lazy, type ComponentType } from 'react'
import { determinantLesson, determinantTopics, matrixTopics, vectorTopics, systemTopics, eigenTopics, quadraticTopics, type ChapterId, type CourseTopic } from '../content/curriculum.ts'
import { questions as determinantQuestions } from '../content/determinant-questions.ts'
import { matrixQuestions } from '../content/matrix-questions.ts'
import { vectorQuestions } from '../content/vector-questions.ts'
import { systemQuestions } from '../content/system-questions.ts'
import { eigenQuestions } from '../content/eigen-questions.ts'
import { quadraticQuestions } from '../content/quadratic-questions.ts'
import { pastExamQuestions } from '../content/past-exams.ts'
import type { PastExamQuestion, Question } from '../content/question-types.ts'

type TopicLink = { id: string; title: string }
type Chapter = {
  number: string
  description: string
  formulaTitle: string
  formula: string
  formulaNote: string
  topics: readonly TopicLink[]
  practiceTopics: readonly TopicLink[]
  questions: readonly Question[]
  exams: readonly PastExamQuestion[]
  Content: ComponentType<{ topicId?: string }>
}

function chapterExams(chapterId: ChapterId) {
  return pastExamQuestions.filter((question) => question.chapterId === chapterId)
    .sort((first, second) => second.source.year - first.source.year)
}

export const chapters = {
  'determinants': {
    number: '第一章',
    description: '从单位正方形的面积变化入手，理解行列式的几何意义，掌握行列变换与展开计算。',
    formulaTitle: '二阶行列式',
    formula: String.raw`\det A=\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc`,
    formulaNote: '绝对值给出面积倍率。非零时，符号决定定向。',
    topics: [{ id: 'theory', title: '面积与定向' }, ...determinantTopics],
    practiceTopics: [{ id: determinantLesson.id, title: '面积、定向与退化' }, ...determinantTopics],
    questions: determinantQuestions,
    exams: chapterExams('determinants'),
    Content: lazy(() => import('./DeterminantContent.tsx').then(({ DeterminantContent }) => ({ default: DeterminantContent }))),
  },
  'matrices': {
    number: '第二章',
    description: '用矩阵表示和复合线性变换，再用消元求逆、判断秩并简化分块计算。',
    formulaTitle: '矩阵乘法',
    formula: String.raw`(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}`,
    formulaNote: '结果的第 i 行、第 j 列由左矩阵的第 i 行与右矩阵的第 j 列逐项乘加。',
    topics: matrixTopics,
    practiceTopics: matrixTopics,
    questions: matrixQuestions,
    exams: chapterExams('matrices'),
    Content: lazy(() => import('./MatrixContent.tsx').then(({ MatrixContent }) => ({ default: MatrixContent }))),
  },
  'vectors': {
    number: '第三章',
    description: '从线性表示出发，理解线性无关、秩与基，再用同一向量的两套坐标练习换基。',
    formulaTitle: '基变换与坐标',
    formula: String.raw`B=CP\ \Longrightarrow\ [x]_C=P[x]_B`,
    formulaNote: 'P 的每一列是对应 B 基向量在 C 下的坐标。',
    topics: vectorTopics,
    practiceTopics: vectorTopics,
    questions: vectorQuestions,
    exams: chapterExams('vectors'),
    Content: lazy(() => import('./VectorContent.tsx').then(({ VectorContent }) => ({ default: VectorContent }))),
  },
  'linear-systems': {
    number: '第四章',
    description: '用增广矩阵消元，判断解的个数，从基础解系和一个特解写出通解。',
    formulaTitle: '有解的秩判据',
    formula: String.raw`Ax=b\text{ 有解}\iff r(A)=r([A\mid b])`,
    formulaNote: '有解时，自由变量的个数等于未知量个数减去系数矩阵的秩。',
    topics: systemTopics,
    practiceTopics: systemTopics,
    questions: systemQuestions,
    exams: chapterExams('linear-systems'),
    Content: lazy(() => import('./SystemContent.tsx').then(({ SystemContent }) => ({ default: SystemContent }))),
  },
  'eigenvalues': {
    number: '第五章',
    description: '观察矩阵保留哪些方向，再理解相似、对角化和实对称矩阵的正交特征基。',
    formulaTitle: '特征方程',
    formula: String.raw`Av=\lambda v,\qquad v\ne0`,
    formulaNote: '特征向量只被数乘。特征值可以为零，特征向量必须非零。',
    topics: eigenTopics,
    practiceTopics: eigenTopics,
    questions: eigenQuestions,
    exams: chapterExams('eigenvalues'),
    Content: lazy(() => import('./EigenContent.tsx').then(({ EigenContent }) => ({ default: EigenContent }))),
  },
  'quadratic-forms': {
    number: '第六章',
    description: '从交叉项建立对称矩阵，用配方和正交变换化简，用惯性与顺序主子式判断正定性。',
    formulaTitle: '二次型换元',
    formula: String.raw`f=x^\mathsf T A x,\qquad x=Cy`,
    formulaNote: '可逆换元后的矩阵为 CᵀAC。',
    topics: quadraticTopics,
    practiceTopics: quadraticTopics,
    questions: quadraticQuestions,
    exams: chapterExams('quadratic-forms'),
    Content: lazy(() => import('./QuadraticContent.tsx').then(({ QuadraticContent }) => ({ default: QuadraticContent }))),
  },
} satisfies Record<ChapterId, Chapter>

export const allQuestions = Object.values(chapters).flatMap(({ questions, exams }) => [...questions, ...exams])

export function topicQuestions(topic: CourseTopic) {
  return chapters[topic.chapterId].questions.filter(({ topicIds }) => topicIds[0] === topic.id)
}
