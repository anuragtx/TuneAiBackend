import express from 'express'
import { registerUser, login } from '../controllers/userController.js'
import authUser from '../middleware/authUser.js'


const userRouter = express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/login',login)


export default userRouter