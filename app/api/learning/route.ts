// app/api/learning/route.ts
import { NextResponse } from "next/server"
import { LearningService } from "@/lib/services/learning-service"

// Allow POST/GET - this is a simplified single-file server route that reads method and act accordingly.

export async function GET(request: Request) {
  const url = new URL(request.url)
  const type = url.searchParams.get("type") // type=content | goals
  try {
    if (type === "content") {
      const level = url.searchParams.get("level") ?? undefined
      const items = await LearningService.listContent(level)
      return NextResponse.json({ items })
    } else {
      // default to goals
      const userId = url.searchParams.get("userId") ?? undefined
      const goals = await LearningService.listGoals(userId)
      return NextResponse.json({ goals })
    }
  } catch (err: any) {
    console.error("learning GET err", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const url = new URL(request.url)
    const action = url.searchParams.get("action") // action=addContent | addGoal | projection | suggestion
    const body = await request.json()

    if (action === "addContent") {
      const res = await LearningService.addContent(body)
      return NextResponse.json(res)
    }

    if (action === "addGoal") {
      const res = await LearningService.createGoal(body)
      return NextResponse.json(res)
    }

    if (action === "projection") {
      // expects body.goalId or monthly + risk etc
      const { goalId } = body
      // fetch goal
      const goal = await LearningService.listGoals() // fallback - you may want to call a specific method
      // For simplicity compute projection if the request includes monthly/risk
      const monthly = body.monthlyContribution ?? 0
      const risk = body.riskProfile ?? "moderate"
      const months = body.months ?? 60
      const rateMap: any = { low: 0.04, moderate: 0.06, high: 0.09 }
      const annual = rateMap[risk] ?? 0.06
      const monthlyRate = annual / 12
      const fv = monthly * (((1 + monthlyRate) ** months - 1) / monthlyRate)
      return NextResponse.json({ projectedValue: Math.round(fv * 100) / 100, months, assumedReturn: annual })
    }

    if (action === "suggestion") {
      // Call your chat endpoint to generate personalized advice.
      // Compose a simple prompt and call internal /api/chat route.
      const userProfile = body.userProfile ?? {}
      const goal = body.goal ?? {}
      const prompt = [
        { role: "system", content: "You are a helpful financial assistant that gives safe, simple investment plans for retail users in India." },
        { role: "user", content: `User profile: ${JSON.stringify(userProfile)}. Goal: ${JSON.stringify(goal)}. Provide a short, actionable 3-step investment plan, recommended asset allocation and suggested instruments (SIPs, index funds, bonds).` }
      ]

      // internal fetch to chat route
      const res = await fetch(`${request.url.replace("/api/learning","")}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: prompt })
      })

      const text = await res.text()
      return NextResponse.json({ suggestion: text })
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 })
  } catch (err: any) {
    console.error("learning POST err", err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
