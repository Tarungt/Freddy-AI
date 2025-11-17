"use client"

import { Area, AreaChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { DollarSign } from "lucide-react"

// Mock portfolio data
const portfolioPerformanceData = [
  { date: "2024-01-01", value: 100000, invested: 95000 },
  { date: "2024-02-01", value: 105000, invested: 100000 },
  { date: "2024-03-01", value: 98000, invested: 102000 },
  { date: "2024-04-01", value: 112000, invested: 105000 },
  { date: "2024-05-01", value: 118000, invested: 108000 },
  { date: "2024-06-01", value: 125430, invested: 110000 },
]

const portfolioAllocation = [
  { name: "Technology", value: 45, amount: 56443.5, color: "hsl(var(--chart-1))" },
  { name: "Healthcare", value: 20, amount: 25086, color: "hsl(var(--chart-2))" },
  { name: "Finance", value: 15, amount: 18814.5, color: "hsl(var(--chart-3))" },
  { name: "Consumer", value: 12, amount: 15051.6, color: "hsl(var(--chart-4))" },
  { name: "Energy", value: 8, amount: 10034.4, color: "hsl(var(--chart-5))" },
]

export function PortfolioChart() {
  const [view, setView] = useState<"performance" | "allocation">("performance")

  const currentValue = portfolioPerformanceData[portfolioPerformanceData.length - 1].value
  const totalInvested = portfolioPerformanceData[portfolioPerformanceData.length - 1].invested
  const totalGain = currentValue - totalInvested
  const totalGainPercent = ((totalGain / totalInvested) * 100).toFixed(2)

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Portfolio Overview
            </CardTitle>
            <CardDescription>
              <span className="text-2xl font-bold">${currentValue.toLocaleString()}</span>
              <span className="ml-2 text-green-600">
                +${totalGain.toLocaleString()} (+{totalGainPercent}%)
              </span>
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant={view === "performance" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("performance")}
            >
              Performance
            </Button>
            <Button
              variant={view === "allocation" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("allocation")}
            >
              Allocation
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {view === "performance" ? (
          <ChartContainer
            config={{
              value: {
                label: "Portfolio Value",
                color: "hsl(var(--chart-1))",
              },
              invested: {
                label: "Total Invested",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioPerformanceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                  className="text-xs"
                />
                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} className="text-xs" />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value, name) => [
                        `$${Number(value).toLocaleString()}`,
                        name === "value" ? "Portfolio Value" : "Total Invested",
                      ]}
                      labelFormatter={(label) => new Date(label).toLocaleDateString()}
                    />
                  }
                />
                <Area
                  type="monotone"
                  dataKey="invested"
                  stackId="1"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stackId="2"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        ) : (
          <div className="space-y-4">
            <ChartContainer
              config={{
                allocation: {
                  label: "Allocation",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {portfolioAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload
                        return (
                          <div className="bg-background border rounded-lg p-3 shadow-lg">
                            <p className="font-medium">{data.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {data.value}% (${data.amount.toLocaleString()})
                            </p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="grid grid-cols-2 gap-4">
              {portfolioAllocation.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.value}% • ${item.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
