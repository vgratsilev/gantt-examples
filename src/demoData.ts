export type Resource = { id: string; name: string; parentId?: string; depth: number }
export type Booking = { id: string; resourceId: string; title: string; start: Date; end: Date; color: string }
export const demoDate = new Date()
export const resources: Resource[] = [
  { id: 'complex', name: 'Комплекс А', depth: 0 },
  { id: 'stand-1', name: 'Стенд 01', parentId: 'complex', depth: 1 },
  { id: 'device-1', name: 'Осциллограф', parentId: 'stand-1', depth: 2 },
  { id: 'device-2', name: 'Генератор сигналов', parentId: 'stand-1', depth: 2 },
  { id: 'stand-2', name: 'Стенд 02', parentId: 'complex', depth: 1 },
  { id: 'device-3', name: 'Анализатор спектра', parentId: 'stand-2', depth: 2 },
  { id: 'device-4', name: 'Источник питания', parentId: 'stand-2', depth: 2 },
]
export function at(hour: number, minute = 0): Date { const date = new Date(demoDate); date.setHours(hour, minute, 0, 0); return date }
export const bookings: Booking[] = [
  { id: 'a', resourceId: 'device-1', title: 'Испытания', start: at(9), end: at(12), color: '#596de8' },
  { id: 'b', resourceId: 'device-2', title: 'Калибровка', start: at(11), end: at(14), color: '#edaa6d' },
  { id: 'c', resourceId: 'device-3', title: 'Диагностика', start: at(13), end: at(16, 30), color: '#54af9a' },
]
// Hard-coded summary intervals for this demo dataset, not extra bookings.
export const summaryBookings: Booking[] = [
  { id: 's1-a', resourceId: 'stand-1', title: 'Частично', start: at(9), end: at(11), color: '#c4cbfa' },
  { id: 's1-b', resourceId: 'stand-1', title: 'Занят', start: at(11), end: at(12), color: '#596de8' },
  { id: 's1-c', resourceId: 'stand-1', title: 'Частично', start: at(12), end: at(14), color: '#c4cbfa' },
  { id: 's2-a', resourceId: 'stand-2', title: 'Частично', start: at(13), end: at(16, 30), color: '#c4cbfa' },
  { id: 'c-a', resourceId: 'complex', title: 'Частично', start: at(9), end: at(16, 30), color: '#c4cbfa' },
]
export const allDisplayBookings = [...bookings, ...summaryBookings]
export const pad = (n: number) => String(n).padStart(2, '0')
export const dateString = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const dateTimeString = (date: Date) => `${dateString(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`
