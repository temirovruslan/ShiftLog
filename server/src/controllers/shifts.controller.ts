import { Request, Response } from 'express'
import { ShiftType } from '../types/shift.types'
import { BadRequestError, NotFoundError } from '../errors'
import Shift from '../models/Shift'
import { StatusCodes } from 'http-status-codes'


// old/testing method to store data
// const shiftsStore: ShiftType[] = []
// let nextShiftId = 1

const startShift = async (req: Request, res: Response) => {
    const workerId = req.user!.id

    // const alreadyOnShift = shiftsStore.find(
    //     (shift) => shift.workerId === workerId && shift.status === 'active'
    // ) old code find for Vanila JS to compare
    const alreadyOnShift = await Shift.findOne({
        worker: workerId,
        status: 'active'
    })

    if (alreadyOnShift) {
        throw new BadRequestError("Worker already on shift")
    }

    const newShift = {

        worker: workerId,
        startTime: new Date(), // server sets this — worker cannot fake it
        status: 'active'
    }

    // shiftsStore.push(newShift) push for JS
    const createdSchema = await Shift.create(newShift)
    res.status(StatusCodes.CREATED).json(createdSchema)
}


const stopShift = async (req: Request, res: Response) => {
    // if user press STOP it should check notes 
    // notes - empty - error
    const { notes } = req.body
    const workerId = req.user!.id
    const endtime = new Date()
    if (notes.length < 1 || notes === 'undefined') {
        throw new BadRequestError("Notes cannot be empty")
    }

    const findActiveShift = await Shift.findOne({
        worker: workerId,
        status: 'active'
    })

    if (!findActiveShift) {
        throw new NotFoundError('No active shifts')
    }
    findActiveShift.endTime = endtime
    findActiveShift.status = "completed"
    findActiveShift.duration = Math.round((endtime.getTime() - findActiveShift.startTime.getTime()) / 60000)
    findActiveShift.notes = notes

    await findActiveShift.save()

    res.status(200).json(findActiveShift)
}



const getAllShifts = async (req: Request, res: Response) => {
    const allShifts = await Shift.find({})
    res.status(200).send(allShifts)
}


const getMyShifts = async (req: Request, res: Response) => {

    const workerId = req.user!.id

    if (!workerId) {
        throw new BadRequestError('Worker id is required')

    }
    const myShifts = await Shift.find({
        worker: workerId
    })
    res.status(StatusCodes.OK).send(myShifts)
}

export { startShift, stopShift, getAllShifts, getMyShifts }

