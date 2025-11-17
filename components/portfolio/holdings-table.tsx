"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Plus, Minus, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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

interface HoldingsTableProps {
  holdings: Holding[] // Accept holdings as prop instead of using mock data
  onAddStock?: () => void
  onSellStock?: (symbol: string) => void
}

export function HoldingsTable({ holdings, onAddStock, onSellStock }: HoldingsTableProps) {
  const [sortBy, setSortBy] = useState<keyof Holding>("marketValue")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const sortedHoldings = [...holdings].sort((a, b) => {
    const aValue = a[sortBy]
    const bValue = b[sortBy]

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortOrder === "asc" ? aValue - bValue : bValue - aValue
    }

    return sortOrder === "asc"
      ? String(aValue).localeCompare(String(bValue))
      : String(bValue).localeCompare(String(aValue))
  })

  const totalMarketValue = holdings.reduce((sum, holding) => sum + holding.marketValue, 0)
  const totalDayChange = holdings.reduce((sum, holding) => sum + holding.dayChange, 0)
  const totalDayChangePercent = totalMarketValue > 0 ? (totalDayChange / (totalMarketValue - totalDayChange)) * 100 : 0

  const handleSort = (column: keyof Holding) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortOrder("desc")
    }
  }

  if (holdings.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>My Holdings</CardTitle>
              <p className="text-muted-foreground mt-2">No stocks in your portfolio yet.</p>
            </div>
            <Button onClick={onAddStock}>
              <Plus className="h-4 w-4 mr-2" />
              Add Stock
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">Start building your portfolio by adding your first stock.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>My Holdings</CardTitle>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-2xl font-bold">${totalMarketValue.toLocaleString()}</span>
              <Badge variant={totalDayChange >= 0 ? "default" : "destructive"} className="flex items-center gap-1">
                {totalDayChange >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {totalDayChange >= 0 ? "+" : ""}${totalDayChange.toFixed(2)} ({totalDayChangePercent.toFixed(2)}%)
              </Badge>
            </div>
          </div>
          <Button onClick={onAddStock}>
            <Plus className="h-4 w-4 mr-2" />
            Add Stock
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("symbol")}>
                  Symbol
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("shares")}>
                  Shares
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("avgCost")}>
                  Avg Cost
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("currentPrice")}>
                  Current Price
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("marketValue")}>
                  Market Value
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("dayChange")}>
                  Day Change
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("totalReturn")}>
                  Total Return
                </TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedHoldings.map((holding) => (
                <TableRow key={holding.symbol}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{holding.symbol}</div>
                      <div className="text-sm text-muted-foreground">{holding.name}</div>
                    </div>
                  </TableCell>
                  <TableCell>{holding.shares}</TableCell>
                  <TableCell>${holding.avgCost.toFixed(2)}</TableCell>
                  <TableCell>${holding.currentPrice.toFixed(2)}</TableCell>
                  <TableCell className="font-medium">${holding.marketValue.toLocaleString()}</TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center gap-1 ${holding.dayChange >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {holding.dayChange >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span>
                        {holding.dayChange >= 0 ? "+" : ""}${holding.dayChange.toFixed(2)}
                      </span>
                      <span className="text-xs">({holding.dayChangePercent.toFixed(2)}%)</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center gap-1 ${holding.totalReturn >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {holding.totalReturn >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span>
                        {holding.totalReturn >= 0 ? "+" : ""}${holding.totalReturn.toFixed(2)}
                      </span>
                      <span className="text-xs">({holding.totalReturnPercent.toFixed(2)}%)</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onSellStock?.(holding.symbol)}>
                          <Minus className="h-4 w-4 mr-2" />
                          Sell Shares
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={onAddStock}>
                          <Plus className="h-4 w-4 mr-2" />
                          Buy More
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
