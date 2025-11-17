// lib/services/learning-service.ts
import { getDatabase } from "@/lib/mongodb"
import type { ContentItem, InvestmentGoal, LearningProgress } from "@/lib/models/learning"
import { ObjectId } from "mongodb"

export class LearningService {
  private static async contentCollection() {
    const db = await getDatabase()
    return db.collection<ContentItem>("learning_content")
  }

  private static async goalsCollection() {
    const db = await getDatabase()
    return db.collection<InvestmentGoal>("investment_goals")
  }

  private static async progressCollection() {
    const db = await getDatabase()
    return db.collection<LearningProgress>("learning_progress")
  }

  // Content
  static async addContent(item: Omit<ContentItem, "_id" | "createdAt">) {
    const coll = await this.contentCollection()
    const doc = { ...item, createdAt: new Date() }
    const res = await coll.insertOne(doc)
    return { insertedId: res.insertedId.toString(), ...doc }
  }

  static async listContent(level?: string) {
    const coll = await this.contentCollection()
    const query = level ? { level } : {}
    const docs = await coll.find(query).sort({ createdAt: -1 }).toArray()
    return docs.map(d => ({ ...d, _id: d._id.toString() }))
  }

  static async getContentById(id: string) {
    const coll = await this.contentCollection()
    const doc = await coll.findOne({ _id: new ObjectId(id) })
    if (!doc) return null
    return { ...doc, _id: doc._id.toString() }
  }

  // Goals
  static async createGoal(goal: Omit<InvestmentGoal, "_id" | "createdAt">) {
    const coll = await this.goalsCollection()
    const doc = { ...goal, createdAt: new Date() }
    const res = await coll.insertOne(doc)
    return { insertedId: res.insertedId.toString(), ...doc }
  }

  static async listGoals(userId?: string) {
    const coll = await this.goalsCollection()
    const query: any = {}
    if (userId) query.userId = userId
    const docs = await coll.find(query).sort({ createdAt: -1 }).toArray()
    return docs.map(d => ({ ...d, _id: d._id.toString() }))
  }

  // Progress
  static async updateProgress(rec: Omit<LearningProgress, "_id">) {
    const coll = await this.progressCollection()
    const filter = { userId: rec.userId, contentId: rec.contentId }
    const update = {
      $set: {
        ...rec,
        lastAccessed: rec.lastAccessed ?? new Date()
      }
    }
    const opts = { upsert: true }
    const res = await coll.updateOne(filter, update, opts)
    return res.acknowledged
  }
}
