import { Request, Response } from 'express'
import { Shift } from '../types/shift.types'


const shiftsStore: Shift[] = []
let nextShiftId = 1

const startShift = async (req: Request, res: Response) => {
    const workerId = req.body.workerId

    const alreadyOnShift = shiftsStore.find(
        (shift) => shift.workerId === workerId && shift.status === 'active'
    )

    if (alreadyOnShift) {
        res.status(400).json({ message: 'You already have an active shift' })
        return
    }

    const newShift = {
        id: nextShiftId++,
        workerId,
        startTime: new Date(), // server sets this — worker cannot fake it
        status: 'active'
    }

    shiftsStore.push(newShift)
    res.status(201).json(newShift)
}


const stopShift = async (req: Request, res: Response) => {
    // if user press STOP it should check notes 
    // notes - empty - error
    const { workerId, notes } = req.body
    const endtime = new Date()
    if (notes.length < 1 || notes === 'undefined') {
        res.status(400).json({ message: "Notes cannot be empty" })
        return // return is empty here STOPS the function from continue
    }


    const findActiveShift = shiftsStore.find(shift => shift.workerId === workerId && shift.status === "active")

    if (!findActiveShift) {
        res.status(404).json({ message: "Worker not founded" })
        return
    }
    findActiveShift.endTime = endtime
    findActiveShift.status = "completed"
    findActiveShift.duration = Math.round((endtime.getTime() - findActiveShift.startTime.getTime()) / 60000)
    findActiveShift.notes = notes

    res.status(200).json(findActiveShift)
}



const getAllShifts = async (req: Request, res: Response) => {
    res.status(200).send(shiftsStore)
}


const getMyShifts = async (req: Request, res: Response) => {
    const workerId = req.query.workerId as string
    if (!workerId) {
        res.status(500).json({ message: `No shifts with such ${workerId}` })
        return
    }
    const myShifts = shiftsStore.filter(shift => shift.workerId === workerId)
    res.status(200).send(myShifts)
}

export { startShift, stopShift, getAllShifts, getMyShifts }

