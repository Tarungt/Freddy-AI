"use client"

import { useState } from "react"
import { HoldingsTable } from "@/components/portfolio/holdings-table"
import { AddStockDialog } from "@/components/portfolio/add-stock-dialog"
import { SellStockDialog } from "@/components/portfolio/sell-stock-dialog"
import { PortfolioChart } from "@/components/charts/portfolio-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, BarChart3, DollarSign } from "lucide-react"
import { MainLayout } from "@/components/layout/main-layout"

interface Holding {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  marketValue: number
  dayChange: number
  dayChangePercent: number
  totalReturn: number
  totalReturnPercent: number
}

const initialHoldings: Holding[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 50,
    avgCost: 150.25,
    currentPrice: 175.43,
    marketValue: 8771.5,
    dayChange: 107.5,
    dayChangePercent: 1.24,
    totalReturn: 1259,
    totalReturnPercent: 16.77,
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    shares: 25,
    avgCost: 135.8,
    currentPrice: 142.56,
    marketValue: 3564,
    dayChange: -21.25,
    dayChangePercent: -0.85,
    totalReturn: 169,
    totalReturnPercent: 4.98,
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    shares: 30,
    avgCost: 365.2,
    currentPrice: 378.85,
    marketValue: 11365.5,
    dayChange: 96.3,
    dayChangePercent: 0.86,
    totalReturn: 409.5,
    totalReturnPercent: 3.74,
  },
]

export default function PortfolioPage() {
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showSellDialog, setShowSellDialog] = useState(false)
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null)
  const [holdings, setHoldings] = useState<Holding[]>(initialHoldings)

  const totalPortfolioValue = holdings.reduce((sum, holding) => sum + holding.marketValue, 0)
  const totalInvested = holdings.reduce((sum, holding) => sum + holding.shares * holding.avgCost, 0)
  const totalDayChange = holdings.reduce((sum, holding) => sum + holding.dayChange, 0)
  const totalDayChangePercent = totalInvested > 0 ? (totalDayChange / (totalPortfolioValue - totalDayChange)) * 100 : 0
  const totalReturn = totalPortfolioValue - totalInvested
  const totalReturnPercent = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0

  const handleSellStock = (symbol: string) => {
    setSelectedSymbol(symbol)
    setShowSellDialog(true)
  }

  const handleAddStock = (newStock: { symbol: string; name: string; shares: number; price: number }) => {
    const existingHolding = holdings.find((h) => h.symbol === newStock.symbol)

    if (existingHolding) {
      // Update existing holding
      const totalShares = existingHolding.shares + newStock.shares
      const totalCost = existingHolding.shares * existingHolding.avgCost + newStock.shares * newStock.price
      const newAvgCost = totalCost / totalShares

      setHoldings((prev) =>
        prev.map((holding) =>
          holding.symbol === newStock.symbol
            ? {
                ...holding,
                shares: totalShares,
                avgCost: newAvgCost,
                currentPrice: newStock.price,
                marketValue: totalShares * newStock.price,
                totalReturn: (newStock.price - newAvgCost) * totalShares,
                totalReturnPercent: ((newStock.price - newAvgCost) / newAvgCost) * 100,
                dayChange: Math.random() * 20 - 10, // Mock day change
                dayChangePercent: (Math.random() - 0.5) * 4,
              }
            : holding,
        ),
      )
    } else {
      // Add new holding
      const newHolding: Holding = {
        symbol: newStock.symbol,
        name: newStock.name,
        shares: newStock.shares,
        avgCost: newStock.price,
        currentPrice: newStock.price,
        marketValue: newStock.shares * newStock.price,
        dayChange: Math.random() * 20 - 10, // Mock day change
        dayChangePercent: (Math.random() - 0.5) * 4,
        totalReturn: 0,
        totalReturnPercent: 0,
      }

      setHoldings((prev) => [...prev, newHolding])
    }
  }

  const handleSellStockComplete = (symbol: string, sharesToSell: number) => {
    setHoldings(
      (prev) =>
        prev
          .map((holding) => {
            if (holding.symbol === symbol) {
              const remainingShares = holding.shares - sharesToSell
              if (remainingShares <= 0) {
                return null // Will be filtered out
              }
              return {
                ...holding,
                shares: remainingShares,
                marketValue: remainingShares * holding.currentPrice,
                totalReturn: (holding.currentPrice - holding.avgCost) * remainingShares,
                totalReturnPercent: ((holding.currentPrice - holding.avgCost) / holding.avgCost) * 100,
              }
            }
            return holding
          })
          .filter(Boolean) as Holding[],
    )
  }

  return (
    <MainLayout>
      <div className="p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Portfolio Management</h1>
          <p className="text-muted-foreground">Manage your stock holdings and track performance.</p>
        </div>

        <div className="space-y-6">
          {/* Portfolio Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Portfolio Value</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalPortfolioValue.toLocaleString()}</div>
                <p className={`text-xs ${totalDayChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {totalDayChange >= 0 ? "+" : ""}${totalDayChange.toFixed(2)} ({totalDayChangePercent.toFixed(2)}%)
                  today
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${totalInvested.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">Across {holdings.length} positions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Return</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${totalReturn >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {totalReturn >= 0 ? "+" : ""}${totalReturn.toFixed(2)}
                </div>
                <p className={`text-xs ${totalReturn >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {totalReturn >= 0 ? "+" : ""}
                  {totalReturnPercent.toFixed(2)}% all time
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Portfolio Chart */}
          <PortfolioChart />

          {/* Holdings Table */}
          <HoldingsTable holdings={holdings} onAddStock={() => setShowAddDialog(true)} onSellStock={handleSellStock} />
        </div>
      </div>

      {/* Dialogs */}
      <AddStockDialog open={showAddDialog} onOpenChange={setShowAddDialog} onStockAdded={handleAddStock} />
      <SellStockDialog
        open={showSellDialog}
        onOpenChange={setShowSellDialog}
        symbol={selectedSymbol}
        holdings={holdings}
        onStockSold={handleSellStockComplete}
      />
    </MainLayout>
  )
}
