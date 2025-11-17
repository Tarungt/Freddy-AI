import { type NextRequest, NextResponse } from "next/server"
import { UserService } from "@/lib/services/user-service"
import type { UserStock } from "@/lib/models/user"

// Get user portfolio
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const user = await UserService.getUserById(userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({ portfolio: user.portfolio })
  } catch (error) {
    console.error("Error fetching portfolio:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// Add stock to portfolio
export async function POST(request: NextRequest) {
  try {
    const { userId, stock }: { userId: string; stock: UserStock } = await request.json()

    if (!userId || !stock) {
      return NextResponse.json({ error: "User ID and stock data are required" }, { status: 400 })
    }

    const success = await UserService.addStockToPortfolio(userId, {
      ...stock,
      purchaseDate: new Date(),
    })

    if (!success) {
      return NextResponse.json({ error: "Failed to add stock" }, { status: 500 })
    }

    return NextResponse.json({ message: "Stock added successfully" })
  } catch (error) {
    console.error("Error adding stock:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// Remove stock from portfolio
export async function DELETE(request: NextRequest) {
  try {
    const { userId, symbol }: { userId: string; symbol: string } = await request.json()

    if (!userId || !symbol) {
      return NextResponse.json({ error: "User ID and symbol are required" }, { status: 400 })
    }

    const success = await UserService.removeStockFromPortfolio(userId, symbol)

    if (!success) {
      return NextResponse.json({ error: "Failed to remove stock" }, { status: 500 })
    }

    return NextResponse.json({ message: "Stock removed successfully" })
  } catch (error) {
    console.error("Error removing stock:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
