"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/hooks/use-toast"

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

interface SellStockDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  symbol: string | null
  holdings: Holding[]
  onStockSold?: (symbol: string, sharesToSell: number) => void
}

export function SellStockDialog({ open, onOpenChange, symbol, holdings, onStockSold }: SellStockDialogProps) {
  const [sharesToSell, setSharesToSell] = useState("")
  const [orderType, setOrderType] = useState<"market" | "limit">("market")
  const [limitPrice, setLimitPrice] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const holding = symbol ? holdings.find((h) => h.symbol === symbol) : null

  const handleSell = async () => {
    if (!holding || !sharesToSell || !symbol) return

    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    onStockSold?.(symbol, Number(sharesToSell))

    setSharesToSell("")
    setLimitPrice("")
    setIsLoading(false)
    onOpenChange(false)

    toast({
      title: "Stock Sold Successfully",
      description: `Sold ${sharesToSell} shares of ${symbol} from your portfolio.`,
    })
  }

  const totalProceeds =
    holding && sharesToSell
      ? (orderType === "market" ? holding.currentPrice : Number(limitPrice) || holding.currentPrice) *
        Number(sharesToSell)
      : 0

  const gainLoss = holding && sharesToSell ? totalProceeds - holding.avgCost * Number(sharesToSell) : 0

  const handleSliderChange = (value: number[]) => {
    if (holding) {
      setSharesToSell(Math.floor((value[0] / 100) * holding.shares).toString())
    }
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setSharesToSell("")
      setLimitPrice("")
    }
    onOpenChange(newOpen)
  }

  if (!holding || !symbol) return null

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Sell {symbol} Shares</DialogTitle>
          <DialogDescription>Choose how many shares you want to sell</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Position */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Current Holdings</p>
                  <p className="text-2xl font-bold">{holding.shares} shares</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Price</p>
                  <p className="text-2xl font-bold">${holding.currentPrice.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Avg Cost</p>
                  <p className="font-semibold">${holding.avgCost.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Market Value</p>
                  <p className="font-semibold">${holding.marketValue.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sell Amount */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shares">Shares to Sell</Label>
              <Input
                id="shares"
                type="number"
                placeholder="0"
                value={sharesToSell}
                onChange={(e) => setSharesToSell(e.target.value)}
                min="1"
                max={holding.shares}
              />
            </div>

            {/* Percentage Slider */}
            <div className="space-y-2">
              <Label>Sell Percentage</Label>
              <Slider
                value={[sharesToSell ? (Number(sharesToSell) / holding.shares) * 100 : 0]}
                onValueChange={handleSliderChange}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Quick Select Buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSharesToSell(Math.floor(holding.shares * 0.25).toString())}
              >
                25%
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSharesToSell(Math.floor(holding.shares * 0.5).toString())}
              >
                50%
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSharesToSell(Math.floor(holding.shares * 0.75).toString())}
              >
                75%
              </Button>
              <Button variant="outline" size="sm" onClick={() => setSharesToSell(holding.shares.toString())}>
                100%
              </Button>
            </div>

            {/* Order Type */}
            <div className="space-y-2">
              <Label>Order Type</Label>
              <div className="flex gap-2">
                <Button
                  variant={orderType === "market" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setOrderType("market")}
                >
                  Market
                </Button>
                <Button
                  variant={orderType === "limit" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setOrderType("limit")}
                >
                  Limit
                </Button>
              </div>
            </div>

            {orderType === "limit" && (
              <div className="space-y-2">
                <Label htmlFor="limitPrice">Limit Price</Label>
                <Input
                  id="limitPrice"
                  type="number"
                  placeholder={holding.currentPrice.toFixed(2)}
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  step="0.01"
                />
              </div>
            )}
          </div>

          {/* Order Summary */}
          {sharesToSell && (
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Shares to sell:</span>
                    <span>{sharesToSell}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Price per share:</span>
                    <span>
                      $
                      {(orderType === "market"
                        ? holding.currentPrice
                        : Number(limitPrice) || holding.currentPrice
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total proceeds:</span>
                    <span>${totalProceeds.toFixed(2)}</span>
                  </div>
                  <div
                    className={`flex justify-between font-semibold border-t pt-2 ${gainLoss >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    <span>Gain/Loss:</span>
                    <span>
                      {gainLoss >= 0 ? "+" : ""}${gainLoss.toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSell}
              disabled={
                !sharesToSell ||
                isLoading ||
                (orderType === "limit" && !limitPrice) ||
                Number(sharesToSell) > holding.shares
              }
              variant="destructive"
            >
              {isLoading ? "Processing..." : `Sell ${sharesToSell || 0} Shares`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
