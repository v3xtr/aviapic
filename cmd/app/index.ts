import express, { type Express } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { logger } from '../../internal/adapter/logger/logger.js'
import cartRoutes from '../../delivery/http/routes/cart.routes.js'
import { bootstrap } from '../../bootstrap.js'

dotenv.config()

const app: Express = express()

app.use(cors({
    origin: "*",
    credentials: true
}))

app.use('/api/cart', cartRoutes)

await bootstrap()

app.listen(process.env.PORT, () => logger.info(`Server started on ${process.env.PORT}`))
