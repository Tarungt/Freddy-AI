"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  TrendingUp,
  MessageCircle,
  BarChart3,
  PieChart,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
} from "lucide-react"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: MessageCircle,
    description: "AI Chat & Overview",
  },
  {
    name: "Portfolio",
    href: "/portfolio",
    icon: PieChart,
    description: "My Stocks & Holdings",
  },
  {
    name: "Charts",
    href: "/charts",
    icon: BarChart3,
    description: "Financial Analysis",
  },
  {
    name: "Analysis",
    href: "/analysis",
    icon: TrendingUp,
    description: "Stock Research",
  },
  {
    name: "Profile",
    href: "/profile",
    icon: User,
    description: "Account Settings",
  },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <div
      className={cn("flex flex-col h-screen bg-card border-r transition-all duration-300", collapsed ? "w-16" : "w-64")}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-primary">FinanceBuddy</span>
          </div>
        )}
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8 p-0">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-12",
                  collapsed ? "px-2" : "px-4",
                  isActive && "bg-primary text-primary-foreground",
                )}
              >
                <item.icon className={cn("h-5 w-5", collapsed ? "" : "mr-3")} />
                {!collapsed && (
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs opacity-70">{item.description}</span>
                  </div>
                )}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Quick Stock Actions */}
      {!collapsed && (
        <div className="p-4 border-t">
          <div className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Add Stock
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
              <Minus className="h-4 w-4 mr-2" />
              Remove Stock
            </Button>
          </div>
        </div>
      )}

      {/* Settings */}
      <div className="p-4 border-t">
        <Link href="/settings">
          <Button variant="ghost" className={cn("w-full justify-start", collapsed ? "px-2" : "px-4")}>
            <Settings className={cn("h-5 w-5", collapsed ? "" : "mr-3")} />
            {!collapsed && "Settings"}
          </Button>
        </Link>
      </div>
    </div>
  )
}
