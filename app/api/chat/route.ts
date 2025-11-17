import { google } from "@ai-sdk/google"
import { streamText, tool } from "ai"
import { z } from "zod"

export const maxDuration = 30

// Stock analysis tools for the chatbot
const getStockPriceTool = tool({
  description: "Get current stock price and basic information",
  inputSchema: z.object({
    symbol: z.string().describe("Stock symbol (e.g., AAPL, GOOGL)"),
  }),
  execute: async ({ symbol }) => {
    // Mock stock data - in production, integrate with real API
    const mockData = {
      AAPL: { price: 175.43, change: 2.15, changePercent: 1.24 },
      GOOGL: { price: 142.56, change: -1.23, changePercent: -0.85 },
      TSLA: { price: 248.42, change: 5.67, changePercent: 2.34 },
      MSFT: { price: 378.85, change: 3.21, changePercent: 0.86 },
      NVDA: { price: 875.28, change: 12.45, changePercent: 1.44 },
    }

    const data = mockData[symbol as keyof typeof mockData] || {
      price: Math.random() * 200 + 50,
      change: (Math.random() - 0.5) * 10,
      changePercent: (Math.random() - 0.5) * 5,
    }

    return {
      symbol,
      price: data.price,
      change: data.change,
      changePercent: data.changePercent,
      recommendation: data.changePercent > 1 ? "BUY" : data.changePercent < -1 ? "SELL" : "HOLD",
    }
  },
})

const analyzePortfolioTool = tool({
  description: "Analyze user portfolio performance and provide recommendations",
  inputSchema: z.object({
    action: z.enum(["overview", "recommendations", "risk-analysis"]),
  }),
  execute: async ({ action }) => {
    // Mock portfolio analysis
    const mockAnalysis = {
      overview: {
        totalValue: 125430.5,
        dayChange: 1250.75,
        dayChangePercent: 1.01,
        topPerformer: "NVDA (+2.4%)",
        worstPerformer: "GOOGL (-0.85%)",
      },
      recommendations: [
        "Consider taking profits on NVDA after recent gains",
        "AAPL showing strong momentum, consider increasing position",
        "Diversify into defensive sectors given market volatility",
      ],
      "risk-analysis": {
        riskScore: 7.2,
        diversificationScore: 6.8,
        volatility: "Medium-High",
        suggestions: ["Reduce tech exposure", "Add bonds for stability"],
      },
    }

    return mockAnalysis[action]
  },
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { messages } = body

    console.log("[v0] Received messages:", messages)

    // Validate that messages exists and is an array
    if (!messages || !Array.isArray(messages)) {
      console.log("[v0] Invalid messages format")
      return new Response(JSON.stringify({ error: "Messages array is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    const systemMessage = {
      role: "system" as const,
      content: `You are Freddy, an AI financial advisor for FinanceBuddy platform. You help users with:
      - Stock analysis and recommendations
      - Portfolio management advice
      - Market insights and trends
      - Risk assessment
      
      Always provide actionable, data-driven advice. Use the available tools to get real-time stock data and portfolio analysis. Be professional but approachable, and always include risk disclaimers when giving investment advice.
      
      Important: Always remind users that this is not financial advice and they should do their own research or consult with a financial advisor.`,
    }

    const validMessages = messages
      .filter((msg: any) => {
        // Check if message has required properties
        if (!msg || typeof msg !== "object") return false

        // Handle different message formats
        if (msg.role && (msg.content || (msg.parts && msg.parts.length > 0))) {
          return true
        }

        return false
      })
      .map((msg: any) => {
        // Convert message to proper format
        let content = ""

        if (msg.content) {
          content = typeof msg.content === "string" ? msg.content : JSON.stringify(msg.content)
        } else if (msg.parts && Array.isArray(msg.parts)) {
          // Handle parts format from UI
          content = msg.parts
            .filter((part: any) => part.text)
            .map((part: any) => part.text)
            .join("")
        }

        return {
          role: msg.role,
          content: content,
        }
      })
      .filter((msg: any) => msg.content && msg.content.trim().length > 0) // Remove empty messages

    console.log("[v0] Processed messages:", validMessages)

    if (validMessages.length === 0) {
      return new Response(JSON.stringify({ error: "No valid messages provided" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    const result = streamText({
      model: google("gemini-2.0-flash-exp"),
      messages: [systemMessage, ...validMessages],
      tools: {
        getStockPrice: getStockPriceTool,
        analyzePortfolio: analyzePortfolioTool,
      },
      maxOutputTokens: 1000,
      temperature: 0.7,
    })

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
