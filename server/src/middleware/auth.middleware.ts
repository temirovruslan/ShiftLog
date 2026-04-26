import jwt from "jsonwebtoken"
import { UnauthenticatedError } from "../errors"
import { Request, Response, NextFunction } from "express"

const auth = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    const token = authHeader?.split(' ')[1]
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new UnauthenticatedError('Authentication invalid')
    }

    try {
        const payload = jwt.verify(token!, process.env.JWT_SECRET! as jwt.JwtPayload)
        req.user = { id: payload.id, name: payload.name }
        next()
    } catch (error) {
        throw new UnauthenticatedError("Authentication invalid")
    }
}



export default auth