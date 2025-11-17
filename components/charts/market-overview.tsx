"use client"

import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { TrendingUp, TrendingDown, Activity } from "lucide-react"

const marketData = [
  { name: "S&P 500", value: 4756.5, change: 35.8, changePercent: 0.76 },
  { name: "NASDAQ", value: 14845.2, change: 182.3, changePercent: 1.24 },
  { name: "DOW", value: 37863.8, change: -128.5, changePercent: -0.34 },
  { name: "Russell 2000", value: 2045.3, change: 15.7, changePercent: 0.77 },
]

const sectorPerformance = [
  { sector: "Technology", performance: 2.4, color: "hsl(var(--chart-1))" },
  { sector: "Healthcare", performance: 1.8, color: "hsl(var(--chart-2))" },
  { sector: "Finance", performance: -0.5, color: "hsl(var(--chart-3))" },
  { sector: "Energy", performance: 3.2, color: "hsl(var(--chart-4))" },
  { sector: "Consumer", performance: 0.9, color: "hsl(var(--chart-5))" },
  { sector: "Utilities", performance: -1.2, color: "hsl(var(--chart-1))" },
]

export function MarketOverview() {
  return (
    <div className="space-y-6">
      {/* Major Indices */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Major Indices
          </CardTitle>
          <CardDescription>Real-time market performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {marketData.map((index) => {
              const isPositive = index.change >= 0
              return (
                <div key={index.name} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{index.name}</h3>
                    {isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold">{index.value.toLocaleString()}</p>
                    <p className={`text-sm ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? "+" : ""}
                      {index.change.toFixed(1)} ({index.changePercent.toFixed(2)}%)
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Sector Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Sector Performance</CardTitle>
          <CardDescription>Today's sector winners and losers</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              performance: {
                label: "Performance (%)",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorPerformance} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="sector" angle={-45} textAnchor="end" height={80} className="text-xs" />
                <YAxis className="text-xs" />
                <ChartTooltip
                  content={
                    <ChartTooltipContent formatter={(value) => [`${Number(value).toFixed(2)}%`, "Performance"]} />
                  }
                />
                <Bar
                  dataKey="performance"
                  fill={(entry) => (entry.performance >= 0 ? "hsl(var(--chart-4))" : "hsl(var(--chart-5))")}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
