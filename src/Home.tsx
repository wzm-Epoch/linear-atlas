import { useEffect } from 'react'
import { allQuestions, chapters } from './chapters/chapters.ts'
import { course } from './content/curriculum.ts'
import { CourseMap } from './CourseMap.tsx'
import { chapterPath, homePath, referencePath, reviewPath, siteName, siteNameEnglish } from './site.ts'
import { studyQueue } from './study-progress.ts'
import { useStudyProgress } from './use-study-progress.ts'
import './home.css'

const questionCount = course.chapters.reduce((count, { id }) => count + chapters[id].questions.length, 0)
const verifiedExamCount = course.chapters.reduce((count, { id }) => count + chapters[id].exams.length, 0)

export function Home() {
  useEffect(() => { document.title = siteName + ' · ' + siteNameEnglish }, [])
  const { progress } = useStudyProgress()
  const { due } = studyQueue(allQuestions, progress, Date.now())

  return <div className="atlas-home" id="home-top">
    <a className="skip" href="#home-main">跳转到正文</a>
    <header className="home-header">
      <div className="home-container home-topbar">
        <a className="home-brand" href={homePath}>
          <span className="home-mark" aria-hidden="true">λ</span>
          <span>{siteName}<small>{siteNameEnglish}</small></span>
        </a>
        <nav aria-label="首页导航">
          <a href="#course-map">课程地图</a>
          <a href="#hands-on">交互实验</a>
          <a href="#study-tools">复习工具</a>
        </nav>
        <a className="home-nav-cta" href={chapterPath('determinants')}>开始学习 <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <main id="home-main" className="home-container" tabIndex={-1}>
      <section className="home-hero" aria-labelledby="home-title">
        <img className="home-hero-art" src={homePath + 'linear-atlas-hero.webp'} alt="" width="1536" height="1024" fetchPriority="high" />
        <div className="home-hero-shade" aria-hidden="true" />
        <div className="home-hero-copy">
          <p className="home-hero-kicker">考研数学一</p>
          <h1 id="home-title">看见<span>线性代数</span></h1>
          <p className="home-hero-intro">从行列式到二次型，在二维与三维实验里理解公式，再用原创练习和考研真题检验。</p>
          <div className="home-hero-actions">
            <a className="home-button" href={chapterPath('determinants')}>从行列式开始 <span aria-hidden="true">→</span></a>
            <a className="home-hero-link" href="#course-map">浏览课程地图 <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      <dl className="home-course-overview" aria-label="课程内容概况">
        <div><dt>线代章节</dt><dd>{course.chapters.length}</dd></div>
        <div><dt>原创练习</dt><dd>{questionCount}</dd></div>
        <div><dt>真题改写</dt><dd>{verifiedExamCount}</dd></div>
      </dl>

      <section id="course-map" className="home-section" aria-labelledby="course-map-title">
        <div className="home-section-heading">
          <h2 id="course-map-title">课程地图</h2>
          <p>选择一章，沿路线学习或跳到想复习的小节。</p>
        </div>
        <CourseMap progress={progress} />
      </section>

      <section id="hands-on" className="home-section" aria-labelledby="hands-on-title">
        <div className="home-section-heading">
          <h2 id="hands-on-title">动手做实验</h2>
          <p>切换输入，观察公式里的结论如何出现在图上。</p>
        </div>
        <div className="home-lab-grid">
          <a className="home-lab-card home-lab-plane" href={chapterPath('matrices', '#experiment')}>
            <div className="home-lab-illustration" aria-hidden="true"><i /><i /></div>
            <div><p>二维实验</p><h3>矩阵复合</h3><p>交换 AB 和 BA，比一比两步变换的结果。</p></div>
            <span className="home-lab-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="home-lab-card home-lab-space" href={chapterPath('vectors', '#spatial-vectors')}>
            <div className="home-lab-illustration" aria-hidden="true"><i /><i /></div>
            <div><p>三维实验</p><h3>向量张成</h3><p>旋转视角，看向量组如何张成直线、平面或空间。</p></div>
            <span className="home-lab-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section id="study-tools" className="home-section home-study-tools" aria-labelledby="study-tools-title">
        <h2 id="study-tools-title">复习工具</h2>
        <div className="home-study-links">
          <a href={referencePath}><span><strong>工具速查</strong><small>跨章搜索公式、判定条件和解题方法</small></span><span aria-hidden="true">→</span></a>
          <a href={reviewPath}><span><strong>错题与复习</strong><small>待复习 {due.length} 道 · 跨章节查看错题</small></span><span aria-hidden="true">→</span></a>
        </div>
      </section>
    </main>

    <footer className="home-container home-footer">
      <span>{siteName} <span aria-hidden="true">/</span> {siteNameEnglish}</span>
      <a href="#home-top">返回顶部 <span aria-hidden="true">↑</span></a>
    </footer>
  </div>
}
