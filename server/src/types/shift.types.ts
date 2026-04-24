export interface ShiftType {
    id: number
    workerId: string
    startTime: Date
    endTime?: Date
    duration?: number
    notes?: string
    status: string
}
