"use client"

import { ChatInterface } from "@/components/chat/chat-interface"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, DollarSign, MessageCircle, Plus, Minus } from "lucide-react"
import { MainLayout } from "@/components/layout/main-layout"

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your portfolio overview and AI assistant.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chat Area */}
          <div className="lg:col-span-2">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  AI Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ChatInterface />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Portfolio Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Portfolio Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Value</span>
                    <span className="font-semibold text-lg">$125,430.50</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Today's Change</span>
                    <span className="font-semibold text-green-600">+$1,250.75 (+1.01%)</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex justify-between text-sm">
                      <span>AAPL</span>
                      <span className="text-green-600">+2.15%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>NVDA</span>
                      <span className="text-green-600">+1.44%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>GOOGL</span>
                      <span className="text-red-600">-0.85%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stock Management */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Sample Stock
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Minus className="h-4 w-4 mr-2" />
                  Remove Stock
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Full Portfolio
                </Button>
              </CardContent>
            </Card>

            {/* Market Status */}
            <Card>
              <CardHeader>
                <CardTitle>Market Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">S&P 500</span>
                    <span className="text-sm text-green-600">+0.75%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">NASDAQ</span>
                    <span className="text-sm text-green-600">+1.23%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">DOW</span>
                    <span className="text-sm text-red-600">-0.34%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
