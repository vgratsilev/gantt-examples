import { DayPilotScheduler } from '@daypilot/daypilot-lite-react'
import { allDisplayBookings, at, dateString, dateTimeString, demoDate } from '../../demoData'

const resources = [{ id: 'complex', name: 'Комплекс А', expanded: true, children: [
  { id: 'stand-1', name: 'Стенд 01', expanded: true, children: [{ id: 'device-1', name: 'Осциллограф' }, { id: 'device-2', name: 'Генератор сигналов' }] },
  { id: 'stand-2', name: 'Стенд 02', expanded: true, children: [{ id: 'device-3', name: 'Анализатор спектра' }, { id: 'device-4', name: 'Источник питания' }] },
] }]
export default function DayPilotExample() {
  return <div className="native-chart daypilot-chart"><div className="demo-note"><span>День · почасовая шкала</span><span>Нажмите на стрелку, чтобы свернуть ресурсы</span></div><DayPilotScheduler
    startDate={dateString(demoDate)} days={1} scale="CellDuration" cellDuration={60} cellWidth={82}
    timeHeaders={[{ groupBy: 'Day', format: 'dddd, d MMMM yyyy' }, { groupBy: 'Hour', format: 'HH:mm' }]}
    locale="ru-ru" treeEnabled treeIndent={16} rowHeaderWidth={220} eventHeight={27}
    resources={resources} events={allDisplayBookings.map(b => ({ id: b.id, resource: b.resourceId, text: b.title, start: dateTimeString(b.start), end: dateTimeString(b.end), backColor: b.color, borderColor: 'transparent', fontColor: '#253050', moveDisabled: true, resizeDisabled: true }))}
    timeRangeSelectedHandling="Disabled" eventMoveHandling="Disabled" eventResizeHandling="Disabled"
    controlRef={scheduler => scheduler?.scrollTo(dateTimeString(at(8)))}
  /><p className="demo-footnote">This software includes <a href="https://www.daypilot.org" target="_blank" rel="noreferrer">DayPilot</a>.</p></div>
}
