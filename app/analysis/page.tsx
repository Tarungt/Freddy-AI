"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Search, Target, AlertTriangle, CheckCircle } from "lucide-react"
import { MainLayout } from "@/components/layout/main-layout"

export default function AnalysisPage() {
  const [searchSymbol, setSearchSymbol] = useState("AAPL")
  const [currentSymbol, setCurrentSymbol] = useState("AAPL")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchSymbol.trim()) {
      setCurrentSymbol(searchSymbol.toUpperCase())
    }
  }

  // Mock analysis data
  const analysisData = {
    symbol: currentSymbol,
    recommendation: "BUY",
    targetPrice: 195.5,
    currentPrice: 182.31,
    upside: 7.2,
    riskScore: 3.2,
    analystRating: 4.2,
    technicalScore: 78,
    fundamentalScore: 85,
  }

  const recommendations = [
    { symbol: "AAPL", action: "BUY", confidence: 85, reason: "Strong earnings growth expected" },
    { symbol: "NVDA", action: "HOLD", confidence: 72, reason: "High valuation but solid fundamentals" },
    { symbol: "GOOGL", action: "BUY", confidence: 90, reason: "AI leadership and cloud growth" },
    { symbol: "TSLA", action: "SELL", confidence: 68, reason: "Overvalued relative to peers" },
  ]

  return (
    <MainLayout>
      <div className="p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Stock Analysis</h1>
          <p className="text-muted-foreground">AI-powered stock analysis and recommendations.</p>
        </div>

        <div className="space-y-6">
          {/* Stock Search */}
          <Card>
            <CardHeader>
              <CardTitle>Analyze Stock</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-2">
                <Input
                  placeholder="Enter stock symbol (e.g., AAPL)"
                  value={searchSymbol}
                  onChange={(e) => setSearchSymbol(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit">
                  <Search className="h-4 w-4 mr-2" />
                  Analyze
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Analysis Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Main Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {analysisData.symbol} Analysis
                  <Badge
                    variant={
                      analysisData.recommendation === "BUY"
                        ? "default"
                        : analysisData.recommendation === "HOLD"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {analysisData.recommendation}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Current Price</p>
                    <p className="text-2xl font-bold">${analysisData.currentPrice}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Target Price</p>
                    <p className="text-2xl font-bold text-green-600">${analysisData.targetPrice}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Upside Potential</span>
                    <span className="text-sm font-medium text-green-600">+{analysisData.upside}%</span>
                  </div>
                  <Progress value={analysisData.upside * 10} className="h-2" />
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Technical</p>
                    <p className="text-lg font-bold">{analysisData.technicalScore}/100</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Fundamental</p>
                    <p className="text-lg font-bold">{analysisData.fundamentalScore}/100</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Risk Score</p>
                    <p className="text-lg font-bold">{analysisData.riskScore}/5</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Strong revenue growth (15% YoY)</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm">Improving profit margins</span>
                </div>
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  <span className="text-sm">High P/E ratio vs industry</span>
                </div>
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-blue-600" />
                  <span className="text-sm">Analyst consensus: Buy (12/15)</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="font-medium">{rec.symbol}</div>
                      <Badge
                        variant={rec.action === "BUY" ? "default" : rec.action === "HOLD" ? "secondary" : "destructive"}
                      >
                        {rec.action}
                      </Badge>
                      <div className="text-sm text-muted-foreground">{rec.reason}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{rec.confidence}%</span>
                      {rec.action === "BUY" ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : rec.action === "SELL" ? (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      ) : (
                        <Target className="h-4 w-4 text-blue-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
