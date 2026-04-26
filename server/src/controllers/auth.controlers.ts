import { Request, Response } from 'express'
import { CustomAPIError, UnauthenticatedError } from '../errors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User'


const login = async (req: Request, res: Response) => {

    const { email, password } = req.body

    if (!email || !password) {
        throw new CustomAPIError("Please provide the email and password", 400)
    }
    // find() returns an array, findOne() returns a single user or null:
    const user = await User.findOne({ email })
    if (!user) {
        // intentionally vague message - don't tell the user whether email or password was wrong
        throw new UnauthenticatedError("Invalid credentials")
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password)
    if (!isPasswordCorrect) {
        throw new UnauthenticatedError("Invalid credential")
    }
  

    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET!, { expiresIn: '30d' })


    res.status(200).json({ message: "User logged in", token })
}



const register = async (req: Request, res: Response) => {
    const { name, email, password } = req.body
    const user = await User.create({ name, password, email })
    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET!, { expiresIn: "30d" })
    res.status(200).json({ user: { name: user.name }, token })
}


export { login, register }
