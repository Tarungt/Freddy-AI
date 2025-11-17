// app/learn/page.tsx
import React, { useEffect, useState } from "react"
import LessonCard from "@/components/learning/LessonCard"
import GoalPlanner from "@/components/learning/GoalPlanner"
import { MainLayout } from "@/components/layout/main-layout"

export default function LearnPage() {
  const [content, setContent] = useState<any[]>([])

  useEffect(() => {
    fetch("/api/learning?type=content")
      .then((r) => r.json())
      .then((data) => setContent(data.items || []))
      .catch(console.error)
  }, [])

  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Learn & Plan</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {content.length === 0 && <div className="text-sm text-gray-500">No lessons yet. Add from admin or use the API.</div>}
            {content.map((c) => <LessonCard key={c._id} item={c} />)}
          </div>
          <aside className="bg-white p-4 rounded shadow">
            <GoalPlanner />
            <div className="mt-4 text-sm text-gray-600">
              Quick tips: Start small with SIPs, maintain 3-6 months emergency fund, diversify.
            </div>
          </aside>
        </div>
      </div>
    </MainLayout>
  )
}
