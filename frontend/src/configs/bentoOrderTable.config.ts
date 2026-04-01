import type { TableColumnType } from 'ant-design-vue'

/** 便當頁面：顯示可選品項清單的欄位（價格用來讓畫面有資訊量） */
export interface BentoRow {
  key: string
  label: string
  price: number
}

export const bentoMenuColumns: TableColumnType<BentoRow>[] = [
  { title: '品項', dataIndex: 'label', key: 'label' },
  { title: '參考價 (元)', dataIndex: 'price', key: 'price' },
]
