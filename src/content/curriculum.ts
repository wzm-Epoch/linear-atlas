export const course = {
  subject: 'math-1',
  syllabusEdition: 2027,
  chapters: [
    { id: 'determinants', title: '行列式' },
    { id: 'matrices', title: '矩阵' },
    { id: 'vectors', title: '向量与向量组' },
    { id: 'linear-systems', title: '线性方程组' },
    { id: 'eigenvalues', title: '特征值与特征向量' },
    { id: 'quadratic-forms', title: '二次型' },
  ],
} as const

export const determinantLesson = {
  id: 'det-geometric-meaning',
  chapterId: 'determinants',
  title: '行列式的几何意义',
  subject: course.subject,
  scope: 'support',
  syllabusEdition: course.syllabusEdition,
  evidenceStatus: 'teaching-only',
  lessonStatus: 'published',
  prerequisiteIds: [],
  sourceRef: 'https://math.libretexts.org/Bookshelves/Linear_Algebra/Understanding_Linear_Algebra_(Austin)/03:_Invertibility_bases_and_coordinate_systems/3.04:_Determinants',
  visualizationId: 'det-unit-square',
} as const

const determinantCore = {
  chapterId: determinantLesson.chapterId,
  subject: course.subject,
  syllabusEdition: course.syllabusEdition,
  scope: 'syllabus',
  evidenceStatus: 'transcription-checked',
  lessonStatus: 'published',
  sourceRef: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=6aa1910be119ac97297a608f',
} as const

export const determinantTopics = [
  { ...determinantCore, id: 'det-definition', number: '1.1', title: '一般阶行列式', prerequisiteIds: [determinantLesson.id], visualizationId: 'det-permutation' },
  { ...determinantCore, id: 'det-properties', number: '1.2', title: '行列式的性质', prerequisiteIds: ['det-definition'], visualizationId: 'det-row-operations' },
  { ...determinantCore, id: 'det-expansion', number: '1.3', title: '余子式与展开', prerequisiteIds: ['det-definition'], visualizationId: 'det-cofactor-grid' },
  { ...determinantCore, id: 'det-calculation', number: '1.4', title: '行列式的计算', prerequisiteIds: ['det-properties', 'det-expansion'], visualizationId: 'det-calculation-steps' },
] as const

export type ChapterId = (typeof course.chapters)[number]['id']

const courseCore = {
  subject: course.subject,
  syllabusEdition: course.syllabusEdition,
  scope: 'syllabus',
  evidenceStatus: 'past-edition-checked',
  lessonStatus: 'published',
  sourceRef: 'https://yz.chsi.com.cn/kyzx/math/201209/20120918/343664987-3.html',
} as const

const matrixCore = { ...courseCore, chapterId: 'matrices' } as const

export const matrixTopics = [
  { ...matrixCore, id: 'matrix-types', number: '2.1', title: '矩阵与常见类型', prerequisiteIds: [] },
  { ...matrixCore, id: 'matrix-operations', number: '2.2', title: '矩阵运算', prerequisiteIds: ['matrix-types'] },
  { ...matrixCore, id: 'matrix-inverse', number: '2.3', title: '逆矩阵与伴随矩阵', prerequisiteIds: ['matrix-operations', 'det-expansion'] },
  { ...matrixCore, id: 'matrix-elementary', number: '2.4', title: '初等变换与等价', prerequisiteIds: ['matrix-operations'] },
  { ...matrixCore, id: 'matrix-rank', number: '2.5', title: '矩阵的秩', prerequisiteIds: ['matrix-elementary', 'det-definition'] },
  { ...matrixCore, id: 'matrix-blocks', number: '2.6', title: '分块矩阵', prerequisiteIds: ['matrix-operations'] },
] as const

export const vectorTopics = [
  { ...courseCore, chapterId: 'vectors', id: 'vector-span', number: '3.1', title: '线性组合与表示', prerequisiteIds: ['matrix-operations'] },
  { ...courseCore, chapterId: 'vectors', id: 'vector-independence', number: '3.2', title: '线性相关与无关', prerequisiteIds: ['vector-span'] },
  { ...courseCore, chapterId: 'vectors', id: 'vector-rank', number: '3.3', title: '向量组的秩', prerequisiteIds: ['vector-independence', 'matrix-rank'] },
  { ...courseCore, chapterId: 'vectors', id: 'vector-basis', number: '3.4', title: '向量空间、基与维数', prerequisiteIds: ['vector-rank'] },
  { ...courseCore, chapterId: 'vectors', id: 'vector-change', number: '3.5', title: '基变换与坐标变换', prerequisiteIds: ['vector-basis', 'matrix-inverse'] },
  { ...courseCore, chapterId: 'vectors', id: 'vector-orthogonal', number: '3.6', title: '正交规范化', prerequisiteIds: ['vector-basis'] },
] as const

export const systemTopics = [
  { ...courseCore, chapterId: 'linear-systems', id: 'system-elimination', number: '4.1', title: '增广矩阵与消元', prerequisiteIds: ['matrix-elementary'] },
  { ...courseCore, chapterId: 'linear-systems', id: 'system-rank', number: '4.2', title: '方程组的秩判据', prerequisiteIds: ['system-elimination', 'matrix-rank'] },
  { ...courseCore, chapterId: 'linear-systems', id: 'system-kernel', number: '4.3', title: '齐次解与基础解系', prerequisiteIds: ['system-rank', 'vector-basis'] },
  { ...courseCore, chapterId: 'linear-systems', id: 'system-affine', number: '4.4', title: '非齐次解的结构', prerequisiteIds: ['system-kernel'] },
  { ...courseCore, chapterId: 'linear-systems', id: 'system-cramer', number: '4.5', title: '克拉默法则', prerequisiteIds: ['det-expansion', 'system-rank'] },
] as const

export const eigenTopics = [
  { ...courseCore, chapterId: 'eigenvalues', id: 'eigen-definition', number: '5.1', title: '求特征值与特征向量', prerequisiteIds: ['det-calculation', 'system-kernel'] },
  { ...courseCore, chapterId: 'eigenvalues', id: 'eigen-similarity', number: '5.2', title: '相似矩阵', prerequisiteIds: ['eigen-definition', 'vector-change'] },
  { ...courseCore, chapterId: 'eigenvalues', id: 'eigen-diagonal', number: '5.3', title: '相似对角化', prerequisiteIds: ['eigen-similarity', 'vector-independence'] },
  { ...courseCore, chapterId: 'eigenvalues', id: 'eigen-symmetric', number: '5.4', title: '实对称矩阵的对角化', prerequisiteIds: ['eigen-diagonal', 'vector-orthogonal'] },
] as const

export const quadraticTopics = [
  { ...courseCore, chapterId: 'quadratic-forms', id: 'quadratic-matrix', number: '6.1', title: '二次型与对称矩阵', prerequisiteIds: ['matrix-operations', 'matrix-rank'] },
  { ...courseCore, chapterId: 'quadratic-forms', id: 'quadratic-congruence', number: '6.2', title: '合同与惯性定理', prerequisiteIds: ['quadratic-matrix', 'matrix-inverse'] },
  { ...courseCore, chapterId: 'quadratic-forms', id: 'quadratic-normal', number: '6.3', title: '标准形与规范形', prerequisiteIds: ['quadratic-congruence', 'eigen-symmetric'] },
  { ...courseCore, chapterId: 'quadratic-forms', id: 'quadratic-definite', number: '6.4', title: '正定二次型与判据', prerequisiteIds: ['quadratic-normal', 'det-calculation'] },
] as const

export function practiceAnchor(topicId: string) {
  return 'practice-' + topicId
}

export const courseTopics = [
  { ...determinantLesson, number: '辅助节' }, ...determinantTopics, ...matrixTopics,
  ...vectorTopics, ...systemTopics, ...eigenTopics, ...quadraticTopics,
]

export type CourseTopic = (typeof courseTopics)[number]
export type TopicDepth = 'overview' | 'standard' | 'exam-ready'

export function topicDepth(topic: CourseTopic): TopicDepth {
  if (topic.id === 'matrix-inverse' || topic.id === 'system-kernel') return 'exam-ready'
  return topic.chapterId === 'determinants' || topic.chapterId === 'matrices' ? 'standard' : 'overview'
}

export const depthLabels: Record<TopicDepth, string> = {
  overview: '概览', standard: '标准讲解', 'exam-ready': '应试样板',
}
