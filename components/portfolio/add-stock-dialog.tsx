"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Search, TrendingUp, TrendingDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface AddStockDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onStockAdded?: (stock: { symbol: string; name: string; shares: number; price: number }) => void // Added callback
}

interface StockQuote {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}

const mockStockQuotes: Record<string, StockQuote> = {
  AAPL: {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
  },
  GOOGL: {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: 142.56,
    change: -1.23,
    changePercent: -0.85,
  },
  MSFT: {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    price: 378.85,
    change: 3.21,
    changePercent: 0.86,
  },
  TSLA: {
    symbol: "TSLA",
    name: "Tesla Inc.",
    price: 248.42,
    change: 5.67,
    changePercent: 2.34,
  },
  NVDA: {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: 875.28,
    change: 12.45,
    changePercent: 1.44,
  },
  AMZN: {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    price: 145.32,
    change: 2.87,
    changePercent: 2.01,
  },
  META: {
    symbol: "META",
    name: "Meta Platforms Inc.",
    price: 298.75,
    change: -4.23,
    changePercent: -1.39,
  },
}

export function AddStockDialog({ open, onOpenChange, onStockAdded }: AddStockDialogProps) {
  const [searchSymbol, setSearchSymbol] = useState("")
  const [selectedStock, setSelectedStock] = useState<StockQuote | null>(null)
  const [shares, setShares] = useState("")
  const [orderType, setOrderType] = useState<"market" | "limit">("market")
  const [limitPrice, setLimitPrice] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast() // Added toast for better UX

  const handleSearch = () => {
    const stock = mockStockQuotes[searchSymbol.toUpperCase()]
    if (stock) {
      setSelectedStock(stock)
    } else {
      // Generate random stock data for demo
      setSelectedStock({
        symbol: searchSymbol.toUpperCase(),
        name: `${searchSymbol.toUpperCase()} Corporation`,
        price: Math.random() * 200 + 50,
        change: (Math.random() - 0.5) * 10,
        changePercent: (Math.random() - 0.5) * 5,
      })
    }
  }

  const handleBuy = async () => {
    if (!selectedStock || !shares) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const purchasePrice = orderType === "market" ? selectedStock.price : Number(limitPrice) || selectedStock.price
    onStockAdded?.({
      symbol: selectedStock.symbol,
      name: selectedStock.name,
      shares: Number(shares),
      price: purchasePrice,
    })

    // Reset form and close dialog
    setSearchSymbol("")
    setSelectedStock(null)
    setShares("")
    setLimitPrice("")
    setIsLoading(false)
    onOpenChange(false)

    toast({
      title: "Stock Added Successfully",
      description: `Added ${shares} shares of ${selectedStock.symbol} to your portfolio.`,
    })
  }

  const totalCost =
    selectedStock && shares
      ? (orderType === "market" ? selectedStock.price : Number(limitPrice) || selectedStock.price) * Number(shares)
      : 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Stock to Portfolio</DialogTitle>
          <DialogDescription>Search for a stock and add it to your portfolio</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Stock Search */}
          <div className="space-y-2">
            <Label htmlFor="symbol">Stock Symbol</Label>
            <div className="flex gap-2">
              <Input
                id="symbol"
                placeholder="Enter symbol (e.g., AAPL, AMZN, META)"
                value={searchSymbol}
                onChange={(e) => setSearchSymbol(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <Button onClick={handleSearch} disabled={!searchSymbol.trim()}>
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stock Quote */}
          {selectedStock && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{selectedStock.symbol}</h3>
                    <p className="text-sm text-muted-foreground">{selectedStock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">${selectedStock.price.toFixed(2)}</p>
                    <div
                      className={`flex items-center gap-1 text-sm ${selectedStock.change >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {selectedStock.change >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {selectedStock.change >= 0 ? "+" : ""}
                      {selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Order Details */}
          {selectedStock && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="shares">Number of Shares</Label>
                  <Input
                    id="shares"
                    type="number"
                    placeholder="0"
                    value={shares}
                    onChange={(e) => setShares(e.target.value)}
                    min="1"
                  />
                </div>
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
              </div>

              {orderType === "limit" && (
                <div className="space-y-2">
                  <Label htmlFor="limitPrice">Limit Price</Label>
                  <Input
                    id="limitPrice"
                    type="number"
                    placeholder={selectedStock.price.toFixed(2)}
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                    step="0.01"
                  />
                </div>
              )}

              {/* Order Summary */}
              {shares && (
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Shares:</span>
                        <span>{shares}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price per share:</span>
                        <span>
                          $
                          {(orderType === "market"
                            ? selectedStock.price
                            : Number(limitPrice) || selectedStock.price
                          ).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between font-semibold border-t pt-2">
                        <span>Total Cost:</span>
                        <span>${totalCost.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button onClick={handleBuy} disabled={!shares || isLoading || (orderType === "limit" && !limitPrice)}>
                  {isLoading ? "Processing..." : `Buy ${shares || 0} Shares`}
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
