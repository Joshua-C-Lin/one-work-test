import type { BuffetDayBlock, BuffetMealSlot, BuffetSuccessOrderCard } from '@/types/meal'

/**
 * 依「當下週曆 + 份數」組出成功彈窗的取餐卡片，與送出的 quantities 一致。
 * 取餐號採 A141 起跳遞增（純展示，正式環境應由後端訂單明細回傳）。
 */
export function buildBuffetSuccessCardsFromOrder(
  weekDays: BuffetDayBlock[],
  quantities: Record<string, number>,
): BuffetSuccessOrderCard[] {
  const cards: BuffetSuccessOrderCard[] = []
  let idx = 0

  for (const day of weekDays) {
    if (!day.meals) continue
    for (const slot of day.meals) {
      if (!slot.orderable) continue
      const qty = quantities[slot.id] ?? 0
      if (qty <= 0) continue
      idx++
      const dishLine = slot.menuItems.join('、')
      const timeLine = formatBuffetSlotTimeLine(day, slot)
      const pickupNo = `A${140 + idx}`
      cards.push({ pickupNo, dishLine, qty, timeLine })
    }
  }

  return cards
}

function formatBuffetSlotTimeLine(day: BuffetDayBlock, slot: BuffetMealSlot): string {
  const ymd = day.date.includes('20') ? day.date : `2026/${day.date}`
  return `${ymd} (${day.weekday}) ${slot.timeRange}`
}
