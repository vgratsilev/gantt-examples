import { useState } from 'react'
import { DayPilotScheduler } from '@daypilot/daypilot-lite-react'
import { allDisplayBookings, at, dateString, dateTimeString, demoDate } from '../../demoData'

const resources = [{ id: 'complex', name: 'Комплекс А', expanded: true, children: [
  { id: 'stand-1', name: 'Стенд 01', expanded: true, children: [{ id: 'device-1', name: 'Осциллограф' }, { id: 'device-2', name: 'Генератор сигналов' }] },
  { id: 'stand-2', name: 'Стенд 02', expanded: true, children: [{ id: 'device-3', name: 'Анализатор спектра' }, { id: 'device-4', name: 'Источник питания' }] },
] }]

type View = 'day' | 'week' | 'month' | 'year'

function getViewConfig(view: View) {
  const date = new Date(demoDate.getFullYear(), demoDate.getMonth(), demoDate.getDate())
  if (view === 'week') {
    date.setDate(date.getDate() - (date.getDay() + 6) % 7)
    return { startDate: dateString(date), days: 7, scale: 'Day' as const, cellWidth: 110,
      timeHeaders: [{ groupBy: 'Month' as const, format: 'MMMM yyyy' }, { groupBy: 'Day' as const, format: 'ddd, d MMM' }] }
  }
  if (view === 'month') {
    date.setDate(1)
    const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
    return { startDate: dateString(date), days, scale: 'Day' as const, cellWidth: 55,
      timeHeaders: [{ groupBy: 'Month' as const, format: 'MMMM yyyy' }, { groupBy: 'Day' as const, format: 'd' }] }
  }
  if (view === 'year') {
    date.setMonth(0, 1)
    const days = new Date(date.getFullYear(), 1, 29).getMonth() === 1 ? 366 : 365
    return { startDate: dateString(date), days, scale: 'Week' as const, cellWidth: 44,
      timeHeaders: [{ groupBy: 'Year' as const, format: 'yyyy' }, { groupBy: 'Month' as const, format: 'MMMM' }, { groupBy: 'Week' as const }] }
  }
  return { startDate: dateString(date), days: 1, scale: 'CellDuration' as const, cellWidth: 82,
    timeHeaders: [{ groupBy: 'Day' as const, format: 'dddd, d MMMM yyyy' }, { groupBy: 'Hour' as const, format: 'HH:mm' }] }
}

export default function DayPilotExample() {
  const [view, setView] = useState<View>('day')
  const viewConfig = getViewConfig(view)
  return <div className="native-chart daypilot-chart"><div className="demo-note"><span>Нажмите на стрелку, чтобы свернуть ресурсы</span><label>Масштаб: <select value={view} onChange={event => setView(event.target.value as View)}><option value="day">День</option><option value="week">Неделя</option><option value="month">Месяц</option><option value="year">Год</option></select></label></div><DayPilotScheduler
    key={view} {...viewConfig} cellDuration={60}
    locale="ru-ru" treeEnabled treeIndent={16} rowHeaderWidth={220} eventHeight={27}
    resources={resources} events={allDisplayBookings.map(b => ({ id: b.id, resource: b.resourceId, text: b.title, start: dateTimeString(b.start), end: dateTimeString(b.end), backColor: b.color, borderColor: 'transparent', fontColor: '#253050', moveDisabled: true, resizeDisabled: true }))}
    timeRangeSelectedHandling="Disabled" eventMoveHandling="Disabled" eventResizeHandling="Disabled"
    controlRef={scheduler => scheduler?.scrollTo(dateTimeString(at(8)))}
  /><p className="demo-footnote">This software includes <a href="https://www.daypilot.org" target="_blank" rel="noreferrer">DayPilot</a>.</p></div>
}
