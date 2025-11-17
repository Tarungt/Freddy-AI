export interface User {
  _id?: string
  email: string
  name: string
  createdAt: Date
  updatedAt: Date
  portfolio: UserStock[]
  preferences: {
    theme: "light" | "dark"
    notifications: boolean
    riskTolerance: "low" | "medium" | "high"
  }
}

export interface UserStock {
  symbol: string
  name: string
  shares: number
  averagePrice: number
  purchaseDate: Date
  currentPrice?: number
  totalValue?: number
  gainLoss?: number
  gainLossPercent?: number
}

export interface StockData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: number
  sector: string
  lastUpdated: Date
}
