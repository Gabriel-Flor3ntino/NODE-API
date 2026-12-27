import { Collection, MongoClient } from 'mongodb'
import * as os from 'node:os'

export const MongoHelper = {
  client: null as MongoClient | null,

  async connect (url: string): Promise<void> {
    this.client = await MongoClient.connect(url, {
      runtimeAdapters: { os },
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000
    })
  },

  async disconnect (): Promise<void> {
    await this.client?.close()
    this.client = null
  },

  getCollection (name: string): Collection {
    if (!this.client) {
      throw new Error('MongoDB is not connected')
    }

    return this.client.db().collection(name)
  },

  map: (collection: any): any => {
    const { _id: id, ...collectionWithoutId } = collection
    return Object.assign({}, collectionWithoutId, {
      id: id.toHexString()
    })
  }
}
