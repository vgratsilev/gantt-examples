import { useState } from 'react'
import { EventTimelinePremium } from '@mui/x-scheduler-premium/event-timeline-premium'
import type { EventTimelinePremiumPreset, SchedulerEvent, SchedulerResource } from '@mui/x-scheduler-premium/models'
import { allDisplayBookings, at, dateTimeString, demoDate } from '../../demoData'
import './MuiTimelineExample.css'

const resources: SchedulerResource[] = [{ id: 'complex', title: 'Комплекс А', children: [
  { id: 'stand-1', title: 'Стенд 01', children: [{ id: 'device-1', title: 'Осциллограф' }, { id: 'device-2', title: 'Генератор сигналов' }] },
  { id: 'stand-2', title: 'Стенд 02', children: [{ id: 'device-3', title: 'Анализатор спектра' }, { id: 'device-4', title: 'Источник питания' }] },
] }]
const defaultPreferences = { ampm: false }

const initialEvents: SchedulerEvent[] = [
  ...allDisplayBookings.map<SchedulerEvent>(booking => ({
    id: booking.id,
    title: booking.title,
    start: dateTimeString(booking.start),
    end: dateTimeString(booking.end),
    resource: booking.resourceId,
    color: booking.resourceId === 'device-2' ? 'orange' : booking.resourceId === 'device-3' ? 'teal' : 'indigo',
    className: booking.title === 'Частично' ? 'mui-demo-partial' : undefined,
    readOnly: booking.id.startsWith('s') || booking.id.startsWith('c-'),
  })),
  { id: 'short-booking', title: 'Проверка 15 мин', start: dateTimeString(at(16, 45)), end: dateTimeString(at(17)), resource: 'device-4', color: 'pink' },
]

export default function MuiTimelineExample() {
  const [events, setEvents] = useState(initialEvents)
  const [preset, setPreset] = useState<EventTimelinePremiumPreset>('dayAndHour')
  return <div className="native-chart mui-timeline-demo" data-preset={preset}><div className="demo-note"><span>Строка «Источник питания» содержит бронь на 15 минут; родительские интервалы заданы вручную</span><label>Масштаб: <select value={preset} onChange={event => setPreset(event.target.value as EventTimelinePremiumPreset)}><option value="dayAndHour">Часы</option><option value="dayAndMonth">Дни</option><option value="dayAndWeek">Недели</option><option value="monthAndYear">Месяцы</option><option value="year">Годы</option></select></label></div><div className="mui-timeline-box"><EventTimelinePremium
    resources={resources} events={events} onEventsChange={setEvents}
    defaultVisibleDate={demoDate} defaultPreferences={defaultPreferences} preset={preset} onPresetChange={setPreset} resourceColumnLabel="Ресурсы"
  /></div></div>
}
