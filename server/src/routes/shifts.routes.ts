import { Router } from "express";
const router = Router()

import {startShift,stopShift, getAllShifts, getMyShifts} from '../controllers/shifts.controller'

router.post('/start', startShift)
router.post('/stop', stopShift)
router.get('/', getAllShifts)
router.get('/my', getMyShifts)

export default router