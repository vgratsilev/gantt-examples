import { useState } from 'react'
import { Scheduler, SchedulerData, ViewType, wrapperFun } from 'react-big-schedule'
import 'react-big-schedule/dist/css/style.css'
import { allDisplayBookings, dateString, dateTimeString, resources } from '../../demoData'

const SchedulerWithDnd = wrapperFun(Scheduler)
const events = [...allDisplayBookings].sort((a, b) => a.start.getTime() - b.start.getTime()).map(b => ({ id: b.id, resourceId: b.resourceId, title: b.title, start: dateTimeString(b.start).replace('T', ' '), end: dateTimeString(b.end).replace('T', ' '), bgColor: b.color }))

export default function BigScheduleExample() {
  const [data] = useState(() => {
    const scheduler = new SchedulerData(dateString(new Date()), ViewType.Day, false, false, {
      schedulerContentHeight: 320, dayResourceTableWidth: 220, dayCellWidth: 75, minuteStep: 60,
      dayStartFrom: 8, dayStopTo: 19, defaultExpanded: true, movable: false, creatable: false, startResizable: false, endResizable: false,
    })
    scheduler.setResources(resources.map(r => ({ id: r.id, name: r.name, parentId: r.parentId, expanded: true })))
    scheduler.setEvents(events)
    return scheduler
  })
  return <div className="native-chart big-chart"><div className="demo-note"><span>Масштаб и дата управляются панелью библиотеки</span><span>Раскрывайте дерево слева</span></div><SchedulerWithDnd schedulerData={data}
    prevClick={sd => { sd.prev(); sd.setEvents(events) }} nextClick={sd => { sd.next(); sd.setEvents(events) }} onSelectDate={(sd, date) => { sd.setDate(date); sd.setEvents(events) }}
    onViewChange={(sd, view) => { sd.setViewType(view.viewType, view.showAgenda, view.isEventPerspective); sd.setEvents(events) }}
    toggleExpandFunc={(sd, id) => sd.toggleExpandStatus(id)}
  /></div>
}
