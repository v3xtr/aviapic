
import "dotenv/config"
import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: "prisma/migrations"
  },
  datasource: {
    url: process.env.DATABASE_URL || "postgresql://aviapic:aviapic_password@85.198.67.72:5432/aviapic_auth_service",
  },
})