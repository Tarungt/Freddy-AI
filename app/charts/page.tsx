"use client"

import type React from "react"

import { StockPriceChart } from "@/components/charts/stock-price-chart"
import { PortfolioChart } from "@/components/charts/portfolio-chart"
import { MarketOverview } from "@/components/charts/market-overview"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Search } from "lucide-react"
import { MainLayout } from "@/components/layout/main-layout"

export default function ChartsPage() {
  const [searchSymbol, setSearchSymbol] = useState("AAPL")
  const [currentSymbol, setCurrentSymbol] = useState("AAPL")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchSymbol.trim()) {
      setCurrentSymbol(searchSymbol.toUpperCase())
    }
  }

  const popularStocks = ["AAPL", "GOOGL", "MSFT", "TSLA", "NVDA", "AMZN"]

  return (
    <MainLayout>
      <div className="p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Financial Charts</h1>
          <p className="text-muted-foreground">Analyze stock performance and market trends.</p>
        </div>

        <div className="space-y-6">
          {/* Stock Search */}
          <Card>
            <CardHeader>
              <CardTitle>Stock Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-2 mb-4">
                <Input
                  placeholder="Enter stock symbol (e.g., AAPL)"
                  value={searchSymbol}
                  onChange={(e) => setSearchSymbol(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </form>
              <div className="flex gap-2 flex-wrap">
                <span className="text-sm text-muted-foreground">Popular:</span>
                {popularStocks.map((symbol) => (
                  <Button
                    key={symbol}
                    variant={currentSymbol === symbol ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentSymbol(symbol)}
                  >
                    {symbol}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stock Price Chart */}
          <StockPriceChart symbol={currentSymbol} />

          {/* Portfolio Chart */}
          <PortfolioChart />

          {/* Market Overview */}
          <MarketOverview />
        </div>
      </div>
    </MainLayout>
  )
}
