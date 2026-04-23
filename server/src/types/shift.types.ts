export interface Shift {
    id: number
    workerId: string
    startTime: Date
    endTime?: Date
    duration?: number
    notes?: string
    status: string
}
