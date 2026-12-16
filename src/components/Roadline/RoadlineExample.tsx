import { useState } from 'react'
import { Timeline, useTimeline } from '@roadline/react'
import '@roadline/styles/roadline.css'
import { allDisplayBookings, at, resources } from '../../demoData'
const groups = resources.map(r => ({ id: r.id, label: r.name, parentId: r.parentId }))
const items = allDisplayBookings.map(b => ({ id: b.id, groupId: b.resourceId, label: b.title, start: b.start.getTime(), end: b.end.getTime(), color: b.color }))
export default function RoadlineExample() {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set())
  const timeline = useTimeline({ groups, items, defaultRange: { start: at(8), end: at(20) }, sidebarWidth: 220, rowHeight: 44, collapsed, locale: 'ru-RU',
    onCollapseToggle: row => setCollapsed(current => { const next = new Set(current); if (next.has(row.id)) next.delete(row.id); else next.add(row.id); return next }),
  })
  return <div className="native-chart roadline-chart"><div className="demo-note"><span>Перетаскивайте шкалу или используйте кнопки масштаба</span><span className="zoom-controls"><button type="button" onClick={() => timeline.zoomBy(1 / 1.5)} aria-label="Уменьшить масштаб">−</button><button type="button" onClick={() => timeline.zoomBy(1.5)} aria-label="Увеличить масштаб">+</button></span></div><Timeline.Root instance={timeline} style={{ height: 390 }}><Timeline.Sidebar header="Ресурсы">{row => <div className="timeline-group" style={{ paddingLeft: 10 + row.depth * 16 }}>{row.collapsible ? <button className="tree-toggle" type="button" aria-label={`${row.collapsed ? 'Развернуть' : 'Свернуть'} ${row.group.label}`} onClick={() => timeline.onCollapseToggle?.(row)}>{row.collapsed ? '▸' : '▾'}</button> : <span className="tree-spacer" />}{row.group.label}</div>}</Timeline.Sidebar><Timeline.Header /><Timeline.Body><Timeline.Grid /></Timeline.Body></Timeline.Root></div>
}
