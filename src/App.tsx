import type { ComponentType, ReactNode } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import DayPilotExample from './components/DayPilot/DayPilotExample'
import BigScheduleExample from './components/ReactBigSchedule/BigScheduleExample'
import ResourceSchedulerExample from './components/ResourceScheduler/ResourceSchedulerExample'
import CalendarTimelineExample from './components/ReactCalendarTimeline/CalendarTimelineExample'
import RoadlineExample from './components/Roadline/RoadlineExample'
import MuiTimelineExample from './components/MuiTimeline/MuiTimelineExample'
import { criteria, solutions } from './solutions'
import type { Solution } from './solutions'
import './App.css'
import './pages.css'

const sitePath = (path = '') => `${import.meta.env.BASE_URL}${path}`

const examples: Record<string, ComponentType> = {
  daypilot: DayPilotExample,
  'big-schedule': BigScheduleExample,
  'resource-scheduler': ResourceSchedulerExample,
  'calendar-timeline': CalendarTimelineExample,
  roadline: RoadlineExample,
  'mui-timeline': MuiTimelineExample,
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>
}

function SolutionLinks({ solution }: { solution: Solution }) {
  return <nav className="solution-links" aria-label={`Ссылки: ${solution.name}`}>
    <ExternalLink href={solution.repository}>{solution.repositoryLabel ?? 'Репозиторий'}</ExternalLink>
    <ExternalLink href={solution.documentation}>Документация</ExternalLink>
    <a className="description-link" href={sitePath(`examples/${solution.id}/`)}>Описание и доработки <span aria-hidden="true">→</span></a>
  </nav>
}

function Layout({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href={sitePath()}><span className="brand-mark">▦</span> <span>RESOURCE<span className="brand-light"> / </span>LAB</span></a>
      <nav className="header-links" aria-label="Разделы сайта"><a href={sitePath()}>Примеры</a><a href={sitePath('comparison/')}>Сравнение</a></nav>
    </header>
    <main id="top" className={wide ? "main main--wide" : "main"}>{children}</main>
    <footer className="footer"><span>ПРОТОТИПЫ ДЛЯ СРАВНЕНИЯ</span><a href="#top">НАВЕРХ ↑</a></footer>
  </div>
}

function HomePage() {
  return <>
    <section className="overview"><nav className="jump-list" aria-label="Примеры библиотек">{solutions.map(solution => <a key={solution.id} href={`#${solution.id}`}><span className="jump-num">{solution.number}</span><span>{solution.name}</span><span className="jump-arrow">↗</span></a>)}</nav></section>
    <div className="section-heading"><div><span className="section-label">ИНТЕРАКТИВНЫЕ ПРИМЕРЫ</span><h1>Диаграмма Ганта</h1></div><a className="comparison-link" href={sitePath('comparison/')}>Сравнить решения <span aria-hidden="true">→</span></a></div>
    <p className="examples-note">Данные демонстрационные и не сохраняются.</p>
    <div className="examples">{solutions.map(solution => {
      const Example = examples[solution.id]
      return <section id={solution.id} className="example" key={solution.id}>
        <div className="example-head"><div className="example-heading"><span className="example-number">{solution.number}</span><div><div className="example-title-line"><h2>{solution.name}</h2><span className="example-tag">{solution.tag}</span></div><p>{solution.description}</p></div></div><code>{solution.packageName}</code></div>
        <div className="demo-frame"><Example /><SolutionLinks solution={solution} /></div>
      </section>
    })}</div>
  </>
}

function Breadcrumbs({ current }: { current: string }) {
  return <nav className="breadcrumbs" aria-label="Навигация по страницам"><a href={sitePath()}>Примеры</a><span aria-hidden="true">/</span><span aria-current="page">{current}</span></nav>
}

function SolutionPage({ solution }: { solution: Solution }) {
  return <div className="content-page">
    <Breadcrumbs current={solution.name} />
    <div className="page-heading"><div><span className="section-label">ОПИСАНИЕ РЕШЕНИЯ / {solution.number}</span><h1>{solution.name}</h1><p>{solution.description}</p></div><span className="example-tag">{solution.tag}</span></div>
    <div className="page-actions"><a href={sitePath(`#${solution.id}`)}>← К примеру</a><a href={sitePath('comparison/')}>Сравнить решения →</a><ExternalLink href={solution.repository}>{solution.repositoryLabel ?? 'Репозиторий'}</ExternalLink><ExternalLink href={solution.documentation}>Документация</ExternalLink></div>
    <div className="assessment-intro"><span className="section-label">ЕДИНЫЕ КРИТЕРИИ</span><h2>Соответствие задаче</h2><p>Те же критерии используются в общей таблице. Выводы основаны на документации решения и проверенном примере.</p></div>
    <div className="assessment-list">{criteria.map((criterion, index) => <section className="assessment-row" key={criterion.id}><div><span className="criterion-number">{String(index + 1).padStart(2, '0')}</span><h2>{criterion.title}</h2></div><p>{solution.assessment[criterion.id]}</p></section>)}</div>
    <details className="full-document"><summary><span><span className="section-label">МАТЕРИАЛ ИЗ ПРОЕКТА</span><strong>Полное описание и доработки</strong><small>Открыть содержимое исходного Markdown-файла</small></span><span className="details-indicator" aria-hidden="true">+</span></summary><div className="markdown-body"><Markdown remarkPlugins={[remarkGfm]} components={{
      h1: 'h2',
      a: ({ href, children, ...props }) => href?.startsWith('../src/') ? <span className="local-source">{children}</span> : <a href={href} {...props} target={href?.startsWith('http') ? '_blank' : undefined} rel={href?.startsWith('http') ? 'noreferrer' : undefined}>{children}</a>,
    }}>{solution.document}</Markdown></div></details>
  </div>
}

function ComparisonPage() {
  return <div className="content-page comparison-page">
    <Breadcrumbs current="Сравнение" />
    <div className="page-heading"><div><span className="section-label">ВСЕ РЕШЕНИЯ</span><h1>Сравнение диаграмм</h1><p>Шесть вариантов по единым критериям. Подробное описание каждого решения доступно по ссылке в таблице.</p></div></div>
    <div className="comparison-scroll">
      <table className="comparison-table"><thead><tr><th scope="col">Критерий</th>{solutions.map(solution => <th scope="col" key={solution.id}><span>{solution.number}</span><a href={sitePath(`examples/${solution.id}/`)}>{solution.name} <span aria-hidden="true">↗</span></a></th>)}</tr></thead>
        <tbody>{criteria.map((criterion, index) => <tr key={criterion.id}><th scope="row"><span>{String(index + 1).padStart(2, '0')}</span>{criterion.title}</th>{solutions.map(solution => <td key={solution.id}><a className="comparison-cell-label" href={sitePath(`examples/${solution.id}/`)}>{solution.name} <span aria-hidden="true">↗</span></a>{solution.assessment[criterion.id]}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <section className="comparison-recommendation" aria-labelledby="recommendation-title">
      <span className="section-label">РЕКОМЕНДАЦИЯ</span>
      <h2 id="recommendation-title">Кандидат № 1 — MUI X Event Timeline</h2>
      <p>Для этой задачи MUI X — наиболее подходящая основа для дальнейшего прототипа: у него есть дерево ресурсов, полосы на родительских строках и проверенный ввод 15-минутных бронирований. При наличии подходящей лицензии Premium можно создать собственный компонент поверх npm-пакета, не перенося исходники библиотеки.</p>
      <p>Потребуется реализовать расчёт занятости стендов и комплексов, правила бронирования и сохранение. Scheduler находится в Preview; точное позиционирование, перетаскивание и изменение границ событий ещё нужно проверить.</p>
      <a href={sitePath('examples/mui-timeline/')}>Описание MUI X и необходимые доработки <span aria-hidden="true">→</span></a>
    </section>
    <p className="comparison-note">Информация основана на сохранённых описаниях и проверке демонстрационных примеров. Возможности, отмеченные как требующие проверки, не подтверждены полноценным сценарием бронирования.</p>
  </div>
}

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const pathname = window.location.pathname
  const path = (base && (pathname === base || pathname.startsWith(`${base}/`)) ? pathname.slice(base.length) : pathname).replace(/\/+$/, '') || '/'
  const solution = path.startsWith('/examples/') ? solutions.find(item => `/examples/${item.id}` === path) : undefined
  let page: ReactNode
  if (path === '/') page = <HomePage />
  else if (path === '/comparison') page = <ComparisonPage />
  else if (solution) page = <SolutionPage solution={solution} />
  else page = <div className="content-page"><Breadcrumbs current="Страница не найдена" /><div className="page-heading"><h1>Страница не найдена</h1><p><a href={sitePath()}>Вернуться к примерам</a></p></div></div>
  return <Layout wide={path === '/comparison'}>{page}</Layout>
}

export default App
