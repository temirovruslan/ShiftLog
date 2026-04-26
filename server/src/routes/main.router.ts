import { Router } from "express";
const router = Router()

import {  login, register } from "../controllers/auth.controlers";

// auth
router.post('/login', login)
router.post('/register', register)


export default router