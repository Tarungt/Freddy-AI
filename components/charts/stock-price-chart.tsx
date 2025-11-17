"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StockPriceChartProps {
  symbol: string
  data?: Array<{
    date: string
    price: number
    volume: number
  }>
}

// Mock data generator for demonstration
const generateMockData = (days: number) => {
  const data = []
  let price = 150 + Math.random() * 100
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Simulate price movement
    price += (Math.random() - 0.5) * 10
    price = Math.max(50, Math.min(300, price)) // Keep price in reasonable range

    data.push({
      date: date.toISOString().split("T")[0],
      price: Number(price.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000,
    })
  }

  return data
}

export function StockPriceChart({ symbol, data }: StockPriceChartProps) {
  const [timeframe, setTimeframe] = useState<"1D" | "1W" | "1M" | "3M" | "1Y">("1M")

  const timeframeData = {
    "1D": generateMockData(1),
    "1W": generateMockData(7),
    "1M": generateMockData(30),
    "3M": generateMockData(90),
    "1Y": generateMockData(365),
  }

  const chartData = data || timeframeData[timeframe]
  const currentPrice = chartData[chartData.length - 1]?.price || 0
  const previousPrice = chartData[chartData.length - 2]?.price || 0
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = ((priceChange / previousPrice) * 100).toFixed(2)
  const isPositive = priceChange >= 0

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {symbol}
              {isPositive ? (
                <TrendingUp className="h-5 w-5 text-green-600" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-600" />
              )}
            </CardTitle>
            <CardDescription>
              <span className="text-2xl font-bold">${currentPrice.toFixed(2)}</span>
              <span className={`ml-2 ${isPositive ? "text-green-600" : "text-red-600"}`}>
                {isPositive ? "+" : ""}
                {priceChange.toFixed(2)} ({priceChangePercent}%)
              </span>
            </CardDescription>
          </div>
          <div className="flex gap-1">
            {(["1D", "1W", "1M", "3M", "1Y"] as const).map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeframe(tf)}
              >
                {tf}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            price: {
              label: "Price",
              color: isPositive ? "hsl(var(--chart-4))" : "hsl(var(--chart-5))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return timeframe === "1D" ? date.toLocaleTimeString() : date.toLocaleDateString()
                }}
                className="text-xs"
              />
              <YAxis domain={["dataMin - 5", "dataMax + 5"]} className="text-xs" />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => [`$${Number(value).toFixed(2)}`, name === "price" ? "Price" : name]}
                    labelFormatter={(label) => {
                      const date = new Date(label)
                      return timeframe === "1D" ? date.toLocaleString() : date.toLocaleDateString()
                    }}
                  />
                }
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke={isPositive ? "hsl(var(--chart-4))" : "hsl(var(--chart-5))"}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
