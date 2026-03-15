import express, { type Express } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import swaggerUi from "swagger-ui-express"
import YAML from "yamljs"
import path from "path"
import * as fs from 'fs'
import profileRoutes from '../../delivery/http/routes/profile.routes.js'
import { logger } from '../../internal/adapter/logger/logger.js'
import { bootstrap } from '../../bootstrap.js'
import { fileURLToPath } from 'url'
import cookieParser from 'cookie-parser'

dotenv.config()

const app: Express = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const file = fs.readFileSync(path.join(__dirname, "../../internal/docs/swagger.yml"), 'utf8')
const swaggerDocument = YAML.parse(file)

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))

app.use(cookieParser())

app.use(express.json())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
    explorer: true,
    customSiteTitle: "Profile Service API"
}))

app.use('/api-docs/json', (req, res) => {
    res.json(swaggerDocument)
})

app.use("/api", profileRoutes)

await bootstrap()

app.listen(process.env.PORT, () =>
    logger.info(`Server started on port ${process.env.PORT}`)
)