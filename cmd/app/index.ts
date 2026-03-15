import express, { Express } from "express"
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config()

const app: Express = express()

app.use(cors())

app.listen(process.env.PORT, () => { console.log("change log to logger") })
