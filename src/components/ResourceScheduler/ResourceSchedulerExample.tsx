import { ResourceScheduler, ViewType } from 'resource-scheduler'
import 'resource-scheduler/style.css'
import { bookings } from '../../demoData'
const resources = [
  { id: 'device-1', name: 'Осциллограф', group: ['Комплекс А', 'Стенд 01'] },
  { id: 'device-2', name: 'Генератор сигналов', group: ['Комплекс А', 'Стенд 01'] },
  { id: 'device-3', name: 'Анализатор спектра', group: ['Комплекс А', 'Стенд 02'] },
  { id: 'device-4', name: 'Источник питания', group: ['Комплекс А', 'Стенд 02'] },
]
export default function ResourceSchedulerExample() {
  return <div className="native-chart resource-chart"><div className="demo-note"><span>Доступны день, неделя, месяц, квартал и год</span><span>Групповые полосы не добавлены</span></div><div className="resource-scheduler-box"><ResourceScheduler
    resources={resources} events={bookings.map(b => ({ id: b.id, resourceId: b.resourceId, title: b.title, startDate: b.start, endDate: b.end, color: b.color }))}
    initialView={ViewType.Day} slotDuration={60} dayStartHour={8} dayEndHour={20} hour12={false} weekStartsOn={1}
    renderResourceHeader={resource => {
      const depth = Array.isArray(resource.group) ? resource.group.length : resource.group ? 1 : 0
      return <span style={{ paddingInlineStart: depth ? depth * 16 + 24 : 0 }}>{resource.name}</span>
    }}
    nowIndicator resourceColumnWidth="220px" timeColumnWidth="90px" />
  </div></div>
}
