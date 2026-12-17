import daypilotDocument from '../docs/daypilot-lite-improvements.md?raw'
import bigScheduleDocument from '../docs/react-big-schedule-improvements.md?raw'
import resourceSchedulerDocument from '../docs/resource-scheduler-improvements.md?raw'
import calendarTimelineDocument from '../docs/react-calendar-timeline-improvements.md?raw'
import roadlineDocument from '../docs/roadline-improvements.md?raw'
import muiTimelineDocument from '../docs/mui-x-timeline-improvements.md?raw'
import solutionIds from './solutionIds.json'

export const criteria = [
  { id: 'timeline', title: 'Таймлайн' },
  { id: 'tree', title: 'Дерево ресурсов' },
  { id: 'scroll', title: 'Прокрутка по времени' },
  { id: 'scale', title: 'Масштаб от дня до года' },
  { id: 'booking', title: 'Создание и форма бронирования' },
  { id: 'duration', title: 'Интервалы от 15 минут' },
  { id: 'summary', title: 'Занятость стендов и комплексов' },
  { id: 'empty', title: 'Пустые дорожки' },
  { id: 'position', title: 'Позиционирование и запрет прошлого' },
  { id: 'customization', title: 'Самостоятельная кастомизация' },
  { id: 'source', title: 'Перенос исходников и лицензия' },
  { id: 'risks', title: 'Ограничения и риски' },
] as const

export type CriterionId = (typeof criteria)[number]['id']
export type Solution = {
  id: string
  number: string
  name: string
  packageName: string
  description: string
  tag: string
  repository: string
  repositoryLabel?: string
  documentation: string
  document: string
  assessment: Record<CriterionId, string>
}

export const solutions: Solution[] = [
  {
    id: solutionIds.daypilot, number: '01', name: 'DayPilot Lite', packageName: '@daypilot/daypilot-lite-react',
    description: 'Готовый планировщик с деревом ресурсов и горизонтальной шкалой.', tag: 'ГОТОВЫЙ SCHEDULER',
    repository: 'https://github.com/DayPilotCode/daypilot-react-scheduler-open-source', repositoryLabel: 'Репозиторий примера', documentation: 'https://doc.daypilot.org/scheduler/react/', document: daypilotDocument,
    assessment: {
      timeline: 'Горизонтальный ресурсный Scheduler с переключением периода в примере.',
      tree: 'Вложенные ресурсы и сворачивание встроены; дерево проверено в демо.',
      scroll: 'Горизонтальная прокрутка внутри заданного диапазона; переход за его границы нужно проверить.',
      scale: 'В примере есть день, неделя, месяц и год; годовой обзор использует недельные ячейки.',
      booking: 'Нужны обработчики, форма и сохранение; в демо выделение интервала отключено.',
      duration: 'Настройку 15-минутной сетки и редактирование нужно проверить; минимум валидировать отдельно.',
      summary: 'Полосы на родителях отображаются; вычисление частичной и полной занятости нужно реализовать.',
      empty: 'Ресурсы и события задаются отдельно; пустое состояние требуется проверить.',
      position: 'Есть scrollTo; правило текущего времени / 09:00 и запрет прошлого нужно реализовать.',
      customization: 'Настройки, callbacks, CSS и собственная обвязка; доступность отдельных API проверить для Lite.',
      source: 'Apache 2.0; исходный JavaScript заявлен в архиве Lite. Состав и сборку архива нужно проверить.',
      risks: 'Lite и Pro различаются; React npm-пакет содержит минифицированную обёртку. Свой форк не собирали.',
    },
  },
  {
    id: solutionIds.bigSchedule, number: '02', name: 'React Big Schedule', packageName: 'react-big-schedule',
    description: 'Планировщик ресурсов с несколькими масштабами и вложенными строками.', tag: 'ГОТОВЫЙ SCHEDULER',
    repository: 'https://github.com/ansulagrawal/react-big-schedule', documentation: 'https://react-big-schedule.ansulagrawal.com/docs', document: bigScheduleDocument,
    assessment: {
      timeline: 'Ресурсный Scheduler с несколькими событиями на строках.',
      tree: 'Ресурсы с parentId и сворачиванием; проверено в демо.',
      scroll: 'Есть прокрутка; переходы за границы текущего диапазона нужно проверить.',
      scale: 'Виды от дня до года; точность коротких событий на крупных масштабах нужно проверить.',
      booking: 'Есть callbacks; форма, правила и сохранение нужны свои. В демо создание отключено.',
      duration: 'В дневном виде доступен minuteStep; 15 минут и минимальную длительность нужно проверить.',
      summary: 'Полосы на родителях отображаются; расчёт частичной и полной занятости нужен свой.',
      empty: 'Отображение при пустом списке событий нужно проверить.',
      position: 'Текущее время / 09:00 и запрет прошлого требуют реализации.',
      customization: 'Настройки SchedulerData, callbacks, шаблоны, CSS и собственная обвязка.',
      source: 'MIT; исходники доступны для форка или переноса в workspace.',
      risks: 'События нужно повторно передавать при смене диапазона в текущей обвязке; touch нужно проверить.',
    },
  },
  {
    id: solutionIds.resourceScheduler, number: '03', name: 'Resource Scheduler', packageName: 'resource-scheduler',
    description: 'Компонент бронирования с группировкой ресурсов и выбором масштаба.', tag: 'РЕСУРСНЫЙ КАЛЕНДАРЬ',
    repository: 'https://github.com/mdobaid311/resource-scheduler', documentation: 'https://resource-scheduler-docs.vercel.app/', document: resourceSchedulerDocument,
    assessment: {
      timeline: 'Горизонтальный таймлайн ресурсов с цветными событиями.',
      tree: 'Вложенные сворачиваемые группы; отступы оборудования добавлены в обвязке.',
      scroll: 'Прокрутка внутри периода и отдельная навигация между периодами.',
      scale: 'День, неделя, месяц, квартал и год; при неделе и крупнее события занимают целые дни.',
      booking: 'onSlotSelect передаёт интервал; нужны форма, состояние и сохранение.',
      duration: 'В дневном виде можно задать slotDuration=15; минимальную длительность нужно проверять отдельно.',
      summary: 'Групповые строки не рисуют интервальные полосы; нужны расчёт и доработка рендера.',
      empty: 'Ресурсы без событий отображаются; пустые родительские строки нужно проверить после доработки.',
      position: 'scrollToTime центрирует время; выравнивание у края и запрет прошлого требуют доработки.',
      customization: 'CSS, callbacks и слоты; для полос групп потребуется менять отрисовку или строить свой UI.',
      source: 'MIT; исходники доступны в репозитории и через shadcn registry с Tailwind v4.',
      risks: 'Групповые полосы отсутствуют; позиция событий округляется по колонкам.',
    },
  },
  {
    id: solutionIds.calendarTimeline, number: '04', name: 'React Calendar Timeline', packageName: 'react-calendar-timeline',
    description: 'Гибкий таймлайн, на котором дерево ресурсов построено отдельно.', tag: 'ГИБКИЙ ТАЙМЛАЙН',
    repository: 'https://github.com/namespace-ee/react-calendar-timeline', documentation: 'https://github.com/namespace-ee/react-calendar-timeline#readme', document: calendarTimelineDocument,
    assessment: {
      timeline: 'Временные интервалы на строках; данные и взаимодействия контролирует приложение.',
      tree: 'Группы плоские; дерево, отступы и сворачивание реализуются в обвязке.',
      scroll: 'Есть прокрутка и управляемый диапазон через onTimeChange.',
      scale: 'Настраиваемый zoom; переключатели день — год и годовой обзор нужно проверить.',
      booking: 'Нужны собственные обработчики создания, форма и сохранение.',
      duration: 'dragSnap по умолчанию 15 минут для drag/resize; минимум и форму нужно валидировать.',
      summary: 'На строках групп можно отрисовать свои интервалы; расчёт занятости нужен свой.',
      empty: 'Строки задаются отдельно от событий; пустое состояние требуется проверить.',
      position: 'Управляемый видимый диапазон; правило текущего времени / 09:00 и запрет прошлого нужны свои.',
      customization: 'groupRenderer, itemRenderer, CSS, callbacks и управление диапазоном.',
      source: 'MIT; доступен исходный репозиторий для форка или переноса в workspace.',
      risks: 'Дерево и бронирование придётся собирать в приложении; установленная версия — beta.',
    },
  },
  {
    id: solutionIds.roadline, number: '05', name: 'Roadline', packageName: '@roadline/react',
    description: 'Headless-таймлайн с вложенными группами и собственным управлением масштабом.', tag: 'HEADLESS',
    repository: 'https://github.com/ruslankriklivyy/roadline', documentation: 'https://github.com/ruslankriklivyy/roadline#readme', document: roadlineDocument,
    assessment: {
      timeline: 'Headless-таймлайн из React-компонентов с отдельным ядром.',
      tree: 'Вложенные группы через parentId; кнопки сворачивания сделаны в обвязке.',
      scroll: 'Есть управление диапазоном и перемещение по времени; взаимодействия нужно проверить.',
      scale: 'Программный zoom и управление диапазоном; режимы от дня до года нужно настроить и проверить.',
      booking: 'Нужны собственные форма, обработчики и сохранение.',
      duration: 'Есть snap и minDurationMs для изменения границ; правила формы и сервера нужны отдельно.',
      summary: 'Полосы на родителях возможны; roll-up задач не заменяет расчёт занятости.',
      empty: 'Группы и интервалы задаются отдельно; пустое состояние требуется проверить.',
      position: 'Управляемый диапазон; правило текущего времени / 09:00 и запрет прошлого нужны свои.',
      customization: 'Headless API, собственные sidebar, render-функции, обработчики и CSS.',
      source: 'MIT; исходники React-обвязки и ядра доступны в monorepo.',
      risks: 'Больше собственной обвязки; модель нескольких броней и roll-up нужно проверить.',
    },
  },
  {
    id: solutionIds.muiTimeline, number: '06', name: 'MUI X Event Timeline', packageName: '@mui/x-scheduler-premium',
    description: 'Premium-таймлайн MUI с вложенными ресурсами и редактированием событий.', tag: 'PREMIUM · PREVIEW',
    repository: 'https://github.com/mui/mui-x', documentation: 'https://mui.com/x/react-scheduler/', document: muiTimelineDocument,
    assessment: {
      timeline: 'Горизонтальный ресурсный Event Timeline; компонент находится в Preview.',
      tree: 'Вложенные ресурсы через children; сворачивание с родительской полосой проверено.',
      scroll: 'Есть горизонтальная прокрутка и навигация по датам; границы диапазона нужно проверить.',
      scale: 'Дискретные пресеты от часов до лет; встроенный плавный zoom пока запланирован.',
      booking: 'Есть встроенный диалог и создание; проверки, сохранение и интеграцию нужно доработать.',
      duration: 'Создание и изменение 15 минут через форму проверены; форма принимает и 5 минут. Длительность и шаг создания настроены на 15 минут; обновлённое поведение при клике, минимум и перетаскивание требуют проверки.',
      summary: 'События на родителях видимы при сворачивании; расчёт занятости нужно реализовать.',
      empty: 'Ресурсы задаются независимо от событий; пустое состояние требуется проверить.',
      position: 'Навигация по дате есть; точное выравнивание часа и запрет прошлого требуют проверки и доработки.',
      customization: 'Собственный компонент поверх npm-пакета: props, callbacks, slots, темы и обвязка.',
      source: 'Коммерческий Premium: исходники доступны, но перенос и доступ регулируются условиями EULA.',
      risks: 'Scheduler Preview; общие ограничения событий и встроенный zoom отмечены как планируемые.',
    },
  },
]
