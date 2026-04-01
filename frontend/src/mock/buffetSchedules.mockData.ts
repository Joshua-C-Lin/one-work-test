import type { BuffetDayBlock } from '@/types/meal'
import {
  defaultDiningLocation,
  defaultMealWeek,
  getDiningLocationLabel,
} from '@/mock/mealShared.mockData'

/** 2026/3月/第2週：Mon 03/09–Fri 03/13（與後端 buffetScheduleData 對齊） */
const SCHEDULE_MAR_W2: BuffetDayBlock[] = [
  {
    id: 'd-0309',
    date: '03/09',
    weekday: '一',
    status: 'menu-pending',
  },
  {
    id: 'd-0310',
    date: '03/10',
    weekday: '二',
    status: 'open',
    meals: [
      {
        id: 'd-0310-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '11:00-13:30',
        orderable: true,
      },
      {
        id: 'd-0310-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'd-0311',
    date: '03/11',
    weekday: '三',
    status: 'open',
    meals: [
      {
        id: 'd-0311-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '11:00-13:30',
        orderable: true,
      },
      {
        id: 'd-0311-afternoon',
        tone: 'afternoon',
        label: '下午茶',
        menuItems: ['薯條', '杯子蛋糕'],
        timeRange: '14:00-17:00',
        orderable: true,
      },
      {
        id: 'd-0311-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'd-0312',
    date: '03/12',
    weekday: '四',
    status: 'suspended',
    suspendReason: '總部股東會，暫停供餐',
    meals: [
      {
        id: 'd-0312-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: [],
        timeRange: '11:00-13:30',
        orderable: false,
      },
      {
        id: 'd-0312-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: [],
        timeRange: '17:00-19:00',
        orderable: false,
      },
    ],
  },
  {
    id: 'd-0313',
    date: '03/13',
    weekday: '五',
    status: 'open',
    meals: [
      {
        id: 'd-0313-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: [],
        timeRange: '11:00-13:30',
        orderable: false,
        suspendNote: '總部股東會，暫停供餐',
      },
      {
        id: 'd-0313-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
]

/** 2026/3月/第1週：Mon 03/02–Wed 03/04 */
const SCHEDULE_MAR_W1: BuffetDayBlock[] = [
  {
    id: 'w1-d1',
    date: '03/02',
    weekday: '一',
    status: 'open',
    meals: [
      {
        id: 'w1-d1-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['排骨飯', '季節青菜', '湯品'],
        timeRange: '11:00-13:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'w1-d2',
    date: '03/03',
    weekday: '二',
    status: 'open',
    meals: [
      {
        id: 'w1-d2-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['雞腿飯', '滷蛋', '泡菜'],
        timeRange: '11:00-13:00',
        orderable: true,
      },
      {
        id: 'w1-d2-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['水餃', '酸辣湯'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'w1-d3',
    date: '03/04',
    weekday: '三',
    status: 'menu-pending',
  },
]

/** 2026/4月/第1週：尚未公佈 */
const SCHEDULE_APR_W3: BuffetDayBlock[] = [
  { id: 'w3-1', date: '04/06', weekday: '一', status: 'menu-pending' },
  { id: 'w3-2', date: '04/07', weekday: '二', status: 'menu-pending' },
  { id: 'w3-3', date: '04/08', weekday: '三', status: 'menu-pending' },
  { id: 'w3-4', date: '04/09', weekday: '四', status: 'menu-pending' },
  { id: 'w3-5', date: '04/10', weekday: '五', status: 'menu-pending' },
]

/** 2026/4月/第2週：Mon 04/13–Fri 04/17 */
const SCHEDULE_APR_W4: BuffetDayBlock[] = [
  {
    id: 'd-0413',
    date: '04/13',
    weekday: '一',
    status: 'menu-pending',
  },
  {
    id: 'd-0414',
    date: '04/14',
    weekday: '二',
    status: 'open',
    meals: [
      {
        id: 'd-0414-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '11:00-13:30',
        orderable: true,
      },
      {
        id: 'd-0414-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'd-0415',
    date: '04/15',
    weekday: '三',
    status: 'open',
    meals: [
      {
        id: 'd-0415-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '11:00-13:30',
        orderable: true,
      },
      {
        id: 'd-0415-afternoon',
        tone: 'afternoon',
        label: '下午茶',
        menuItems: ['薯條', '杯子蛋糕'],
        timeRange: '14:00-17:00',
        orderable: true,
      },
      {
        id: 'd-0415-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'd-0416',
    date: '04/16',
    weekday: '四',
    status: 'suspended',
    suspendReason: '總部股東會，暫停供餐',
    meals: [
      {
        id: 'd-0416-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: [],
        timeRange: '11:00-13:30',
        orderable: false,
      },
      {
        id: 'd-0416-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: [],
        timeRange: '17:00-19:00',
        orderable: false,
      },
    ],
  },
  {
    id: 'd-0417',
    date: '04/17',
    weekday: '五',
    status: 'open',
    meals: [
      {
        id: 'd-0417-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: [],
        timeRange: '11:00-13:30',
        orderable: false,
        suspendNote: '總部股東會，暫停供餐',
      },
      {
        id: 'd-0417-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
]

/** 2026/5月/第1週：Mon 05/04–Fri 05/08 */
const SCHEDULE_MAY_W5: BuffetDayBlock[] = [
  {
    id: 'd-0504',
    date: '05/04',
    weekday: '一',
    status: 'menu-pending',
  },
  {
    id: 'd-0505',
    date: '05/05',
    weekday: '二',
    status: 'open',
    meals: [
      {
        id: 'd-0505-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '11:00-13:30',
        orderable: true,
      },
      {
        id: 'd-0505-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'd-0506',
    date: '05/06',
    weekday: '三',
    status: 'open',
    meals: [
      {
        id: 'd-0506-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '11:00-13:30',
        orderable: true,
      },
      {
        id: 'd-0506-afternoon',
        tone: 'afternoon',
        label: '下午茶',
        menuItems: ['薯條', '杯子蛋糕'],
        timeRange: '14:00-17:00',
        orderable: true,
      },
      {
        id: 'd-0506-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
  {
    id: 'd-0507',
    date: '05/07',
    weekday: '四',
    status: 'suspended',
    suspendReason: '總部股東會，暫停供餐',
    meals: [
      {
        id: 'd-0507-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: [],
        timeRange: '11:00-13:30',
        orderable: false,
      },
      {
        id: 'd-0507-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: [],
        timeRange: '17:00-19:00',
        orderable: false,
      },
    ],
  },
  {
    id: 'd-0508',
    date: '05/08',
    weekday: '五',
    status: 'open',
    meals: [
      {
        id: 'd-0508-lunch',
        tone: 'lunch',
        label: '午餐',
        menuItems: [],
        timeRange: '11:00-13:30',
        orderable: false,
        suspendNote: '總部股東會，暫停供餐',
      },
      {
        id: 'd-0508-dinner',
        tone: 'dinner',
        label: '晚餐',
        menuItems: ['炒麵', '蔥爆牛肉', '炒空心菜', '茶碗蒸', '西瓜'],
        timeRange: '17:00-19:00',
        orderable: true,
      },
    ],
  },
]

/**
 * 依「週次 value」切換不同週曆；接 API 後可整包換成後端回傳。
 */
export const buffetWeekSchedules: Record<string, BuffetDayBlock[]> = {
  '2026-w1': SCHEDULE_MAR_W1,
  '2026-w2': SCHEDULE_MAR_W2,
  '2026-w3': SCHEDULE_APR_W3,
  '2026-w4': SCHEDULE_APR_W4,
  '2026-w5': SCHEDULE_MAY_W5,
}

export function resolveBuffetWeekDays(weekKey: string): BuffetDayBlock[] {
  return buffetWeekSchedules[weekKey] ?? buffetWeekSchedules[defaultMealWeek]
}

/**
 * 非總部地點時，菜名加註園區（純前端示意，避免以為各地菜單完全相同）；
 * 使用複本，不修改快取裡的原始週曆。
 */
export function applyLocationToSchedule(
  days: BuffetDayBlock[],
  locationValue: string,
): BuffetDayBlock[] {
  if (locationValue === defaultDiningLocation) return days
  const tag = getDiningLocationLabel(locationValue)
  return days.map((day) => ({
    ...day,
    meals: day.meals?.map((slot) => ({
      ...slot,
      menuItems: slot.menuItems.map((d) => `${d}（${tag}）`),
    })),
  }))
}

/** 依週次 + 地點取得畫面上要畫的那一版週曆 */
export function getBuffetScheduleForFilters(
  weekKey: string,
  locationValue: string,
): BuffetDayBlock[] {
  const base = JSON.parse(
    JSON.stringify(resolveBuffetWeekDays(weekKey)),
  ) as BuffetDayBlock[]
  return applyLocationToSchedule(base, locationValue)
}

/** 各週可訂格初始份數（切換週次時會重載） */
export const buffetInitialQuantitiesByWeek: Record<string, Record<string, number>> = {
  '2026-w1': {
    'w1-d1-lunch': 1,
    'w1-d2-lunch': 0,
    'w1-d2-dinner': 0,
  },
  '2026-w2': {
    'd-0310-lunch': 2,
    'd-0310-dinner': 0,
    'd-0311-lunch': 1,
    'd-0311-afternoon': 0,
    'd-0311-dinner': 1,
    'd-0313-dinner': 0,
  },
  '2026-w3': {},
  '2026-w4': {
    'd-0414-lunch': 2,
    'd-0414-dinner': 0,
    'd-0415-lunch': 1,
    'd-0415-afternoon': 0,
    'd-0415-dinner': 1,
    'd-0417-dinner': 0,
  },
  '2026-w5': {
    'd-0505-lunch': 2,
    'd-0505-dinner': 0,
    'd-0506-lunch': 1,
    'd-0506-afternoon': 0,
    'd-0506-dinner': 1,
    'd-0508-dinner': 0,
  },
}
