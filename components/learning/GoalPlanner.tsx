// components/learning/GoalPlanner.tsx
"use client"
import React, { useState } from "react"

export default function GoalPlanner() {
  const [name, setName] = useState("")
  const [target, setTarget] = useState("")
  const [monthly, setMonthly] = useState("")
  const [risk, setRisk] = useState("moderate")
  const [msg, setMsg] = useState("")

  async function createGoal(e: React.FormEvent) {
    e.preventDefault()
    setMsg("Saving...")
    const res = await fetch("/api/learning?action=addGoal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        targetAmount: parseFloat(target),
        monthlyContribution: parseFloat(monthly || "0"),
        riskProfile: risk
      })
    })
    const data = await res.json()
    setMsg(`Goal created (id=${data.insertedId}). Generating projection...`)

    const proj = await fetch("/api/learning?action=projection", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ monthlyContribution: parseFloat(monthly || "0"), riskProfile: risk, months: 60 })
    })
    const pj = await proj.json()
    setMsg(`Projected value (5 years): ₹${pj.projectedValue}`)
  }

  async function askSuggestion() {
    setMsg("Requesting AI suggestion...")
    const goal = { name, targetAmount: parseFloat(target), monthlyContribution: parseFloat(monthly || "0"), riskProfile: risk }
    const user = { age: 30 } // replace with real user profile
    const res = await fetch("/api/learning?action=suggestion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userProfile: user, goal })
    })
    const json = await res.json()
    setMsg(json.suggestion || JSON.stringify(json))
  }

  return (
    <div>
      <h3 className="font-semibold">Goal Planner</h3>
      <form className="mt-3 space-y-2" onSubmit={createGoal}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Goal name" className="w-full p-2 border rounded" required />
        <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target amount (₹)" className="w-full p-2 border rounded" required />
        <input value={monthly} onChange={(e) => setMonthly(e.target.value)} placeholder="Monthly saving (₹)" className="w-full p-2 border rounded" />
        <select value={risk} onChange={e => setRisk(e.target.value)} className="w-full p-2 border rounded">
          <option value="low">Low</option>
          <option value="moderate">Moderate</option>
          <option value="high">High</option>
        </select>
        <div className="flex gap-2">
          <button className="flex-1 bg-blue-600 text-white p-2 rounded">Create & Project</button>
          <button type="button" onClick={askSuggestion} className="bg-gray-100 p-2 rounded">AI Suggest</button>
        </div>
      </form>
      {msg && <p className="mt-3 text-sm text-gray-700 whitespace-pre-wrap">{msg}</p>}
    </div>
  )
}
