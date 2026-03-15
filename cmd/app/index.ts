import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { logger } from "../../internal/adapter/logger/logger.js";
import authRoutes from '../../delivery/http/routes/auth.routes.js'
import { bootstrap } from '../../bootstrap.js';
import swaggerUi from 'swagger-ui-express'
import cookieParser from 'cookie-parser'
import YAML from 'yamljs'
import * as path from 'node:path'
import * as fs from 'fs'
import { fileURLToPath } from 'node:url';

dotenv.config()

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const file = fs.readFileSync(path.join(__dirname, "../../internal/docs/swagger.yml"), 'utf8')
const swaggerDocument = YAML.parse(file)

app.use(cors({
    origin: "*",
    credentials: true,
}))

app.use(express.json())
app.use(cookieParser())

app.use("/api", authRoutes)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
    explorer: true,
    customSiteTitle: 'Auth Service API'
}))

app.use('/api-docs/json', (_, res) => {
    res.json(swaggerDocument);
})

await bootstrap()

app.listen(process.env.PORT, () => logger.info(`Server started on port ${process.env.PORT}`))
