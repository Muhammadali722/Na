export interface RoomType {
    id: number
    numberId: number
    name: string
    createdAt: string
    // Optional fields that might come from API
    capacity?: number
    description?: string
    status?: boolean
  }