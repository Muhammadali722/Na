import type { ReactNode } from 'react'

export  interface GroupsType {
	id: number
	stackId: number
	name?: string
	status: boolean
	roomId: number
	createdAt: string
	stack: {
		id: number
		name: string
		image: string
		createdAt: string
	}
	room: {
		id: number
		numberId: number
		name: string
		cratedAt: string
	}
	// name?: string
	key: number
	roomName?: string
	stackName?: string
	action: ReactNode
	groupID?: string
	mainTeacher?: string
	mainTeacherId?: number
	supportTeacher?: string
	supportTeacherId?: number
}
// Finished by Muhammadali