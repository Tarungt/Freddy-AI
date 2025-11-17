import { getDatabase } from "@/lib/mongodb"
import type { User, UserStock } from "@/lib/models/user"
import { ObjectId } from "mongodb"

export class UserService {
  private static async getCollection() {
    const db = await getDatabase()
    return db.collection<User>("users")
  }

  static async createUser(userData: Omit<User, "_id" | "createdAt" | "updatedAt">): Promise<User> {
    const collection = await this.getCollection()
    const user: User = {
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
      portfolio: [],
      preferences: {
        theme: "light",
        notifications: true,
        riskTolerance: "medium",
      },
    }

    const result = await collection.insertOne(user)
    return { ...user, _id: result.insertedId.toString() }
  }

  static async getUserById(userId: string): Promise<User | null> {
    const collection = await this.getCollection()
    const user = await collection.findOne({ _id: new ObjectId(userId) })
    return user ? { ...user, _id: user._id.toString() } : null
  }

  static async getUserByEmail(email: string): Promise<User | null> {
    const collection = await this.getCollection()
    const user = await collection.findOne({ email })
    return user ? { ...user, _id: user._id.toString() } : null
  }

  static async addStockToPortfolio(userId: string, stock: UserStock): Promise<boolean> {
    const collection = await this.getCollection()
    const result = await collection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $push: { portfolio: stock },
        $set: { updatedAt: new Date() },
      },
    )
    return result.modifiedCount > 0
  }

  static async removeStockFromPortfolio(userId: string, symbol: string): Promise<boolean> {
    const collection = await this.getCollection()
    const result = await collection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $pull: { portfolio: { symbol } },
        $set: { updatedAt: new Date() },
      },
    )
    return result.modifiedCount > 0
  }

  static async updateUserPortfolio(userId: string, portfolio: UserStock[]): Promise<boolean> {
    const collection = await this.getCollection()
    const result = await collection.updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          portfolio,
          updatedAt: new Date(),
        },
      },
    )
    return result.modifiedCount > 0
  }
}
