// components/learning/LessonCard.tsx
import React from "react"
import Link from "next/link"

export default function LessonCard({ item }: { item: any }) {
  return (
    <div className="p-4 border rounded">
      <h3 className="font-medium">{item.title}</h3>
      <p className="text-xs text-gray-500">{item.level} • {item.tags?.join(", ")}</p>
      <div className="mt-2 text-sm line-clamp-3" dangerouslySetInnerHTML={{ __html: item.content }} />
      <div className="mt-3">
        <Link href={`/learn/${item._id}`} className="text-blue-600 text-sm">Read more →</Link>
      </div>
    </div>
  )
}
