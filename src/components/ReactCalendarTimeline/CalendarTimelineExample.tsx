import { useState } from 'react'
import Timeline, { TodayMarker, TimelineMarkers } from 'react-calendar-timeline'
import 'react-calendar-timeline/style.css'
import { allDisplayBookings, at, resources } from '../../demoData'
export default function CalendarTimelineExample() {
  const [collapsed, setCollapsed] = useState<string[]>([])
  const visible = resources.filter(r => !(r.parentId && (collapsed.includes(r.parentId) || (r.depth === 2 && collapsed.includes('complex')))))
  const groups = visible.map(r => ({ id: r.id, title: r.name, depth: r.depth, parent: resources.some(child => child.parentId === r.id) }))
  const items = allDisplayBookings.filter(b => visible.some(r => r.id === b.resourceId)).map(b => ({ id: b.id, group: b.resourceId, title: b.title, start_time: b.start.getTime(), end_time: b.end.getTime(), itemProps: { style: { backgroundColor: b.color, borderColor: b.color, color: '#24304a', borderRadius: '6px' } } }))
  return <div className="native-chart calendar-chart"><div className="demo-note"><span>Прокрутка по времени · Alt + колесо для масштаба</span><span>Дерево реализовано в обвязке</span></div><Timeline
    groups={groups} items={items} defaultTimeStart={at(8).getTime()} defaultTimeEnd={at(20).getTime()}
    sidebarWidth={220} lineHeight={44} itemHeightRatio={0.65} canMove={false} canResize={false} canChangeGroup={false}
    groupRenderer={({ group }) => <div className="timeline-group" style={{ paddingLeft: 12 + group.depth * 17 }}>{group.parent ? <button className="tree-toggle" type="button" aria-label={`${collapsed.includes(group.id) ? 'Развернуть' : 'Свернуть'} ${group.title}`} onClick={() => setCollapsed(current => current.includes(group.id) ? current.filter(id => id !== group.id) : [...current, group.id])}>{collapsed.includes(group.id) ? '▸' : '▾'}</button> : <span className="tree-spacer" />}{group.title}</div>}
  ><TimelineMarkers><TodayMarker /></TimelineMarkers></Timeline></div>
}
