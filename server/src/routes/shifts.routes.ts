import { Router } from "express";
const router = Router()
import auth from "../middleware/auth.middleware";
import { startShift, stopShift, getAllShifts, getMyShifts } from '../controllers/shifts.controller'


// shift
router.post('/start', auth, startShift)
router.post('/stop', auth, stopShift)
router.get('/', auth, getAllShifts)
router.get('/my', auth, getMyShifts)


export default router