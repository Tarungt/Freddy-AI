"use client"

import type React from "react"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Bot, User, TrendingUp, TrendingDown } from "lucide-react"

export function ChatInterface() {
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && status !== "in_progress") {
      sendMessage({ text: input })
      setInput("")
    }
  }

  const formatStockData = (data: any) => {
    const isPositive = data.changePercent > 0
    return (
      <div className="bg-card border rounded-lg p-4 my-2 max-w-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-lg">{data.symbol}</span>
          <span
            className={`flex items-center gap-1 text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}
          >
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {data.changePercent.toFixed(2)}%
          </span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Price:</span>
            <span className="font-medium">${data.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Change:</span>
            <span className={`font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
              ${data.change.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Recommendation:</span>
            <span
              className={`font-bold text-xs px-2 py-1 rounded ${
                data.recommendation === "BUY"
                  ? "bg-green-100 text-green-800"
                  : data.recommendation === "SELL"
                    ? "bg-red-100 text-red-800"
                    : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {data.recommendation}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full max-h-[600px]">
      {/* Chat Header */}
      <div className="flex items-center gap-3 p-4 border-b bg-card">
        <Avatar>
          <AvatarFallback className="bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold">Freddy</h3>
          <p className="text-sm text-muted-foreground">Your AI Financial Assistant</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-muted-foreground py-8">
            <Bot className="h-12 w-12 mx-auto mb-4 text-primary" />
            <p className="text-lg font-medium mb-2">Welcome to Freddy!</p>
            <p className="text-sm">Ask me about stock prices, portfolio analysis, or market insights.</p>
            <div className="mt-4 space-y-2 text-xs">
              <p>Try asking:</p>
              <p>"What's the current price of AAPL?"</p>
              <p>"Analyze my portfolio performance"</p>
              <p>"Should I buy or sell TSLA?"</p>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            {message.role === "assistant" && (
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            )}

            <div className={`max-w-[80%] ${message.role === "user" ? "order-first" : ""}`}>
              {message.parts.map((part, index) => {
                switch (part.type) {
                  case "text":
                    return (
                      <Card
                        key={index}
                        className={`${
                          message.role === "user" ? "bg-primary text-primary-foreground ml-auto" : "bg-card"
                        }`}
                      >
                        <CardContent className="p-3">
                          <p className="text-sm whitespace-pre-wrap">{part.text}</p>
                        </CardContent>
                      </Card>
                    )

                  case "tool-getStockPrice":
                    if (part.state === "output-available") {
                      return <div key={index}>{formatStockData(part.output)}</div>
                    }
                    return (
                      <Card key={index} className="bg-muted">
                        <CardContent className="p-3">
                          <p className="text-sm text-muted-foreground">
                            Getting stock data for {part.input?.symbol}...
                          </p>
                        </CardContent>
                      </Card>
                    )

                  case "tool-analyzePortfolio":
                    if (part.state === "output-available") {
                      const data = part.output
                      return (
                        <Card key={index} className="bg-card border">
                          <CardContent className="p-4">
                            <h4 className="font-semibold mb-2">Portfolio Analysis</h4>
                            <pre className="text-xs bg-muted p-2 rounded overflow-x-auto">
                              {JSON.stringify(data, null, 2)}
                            </pre>
                          </CardContent>
                        </Card>
                      )
                    }
                    return (
                      <Card key={index} className="bg-muted">
                        <CardContent className="p-3">
                          <p className="text-sm text-muted-foreground">Analyzing your portfolio...</p>
                        </CardContent>
                      </Card>
                    )

                  default:
                    return null
                }
              })}
            </div>

            {message.role === "user" && (
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}

        {status === "in_progress" && (
          <div className="flex gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <Card className="bg-card">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground">Thinking...</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t bg-card">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about stocks, portfolio, or market insights..."
            disabled={status === "in_progress"}
            className="flex-1"
          />
          <Button type="submit" disabled={!input.trim() || status === "in_progress"} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          This is not financial advice. Always do your own research.
        </p>
      </form>
    </div>
  )
}
