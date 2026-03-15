import { router } from "../../../internal/adapter/router/router.js";
import { IAuthService } from "../../../internal/interfaces/auth.service.interface.js";
import { AuthService } from "../../../internal/service/auth.service.js";
import { AuthController } from "../auth.controller.js";
import { IAuthController } from "../interfaces/auth.controller.interface.js";
import { IAuthRepo } from "../../../internal/interfaces/auth.repo.interface.js";
import { AuthRepo } from "../../../internal/repo/auth.repo.js";
import { UserEvents } from "../../../internal/service/user.events.js";
import { Channel } from "amqplib";
import { BrokerConnection } from "../../../internal/adapter/rabbit/rabbit.js";
import { prisma } from "../../../internal/adapter/prisma/prisma.js";

const broker = new BrokerConnection()
const channel: Channel = await broker.connect()
const userEvents = new UserEvents(channel)
const authRepo: IAuthRepo = new AuthRepo(prisma)
const authService: IAuthService = new AuthService(authRepo, userEvents);
const authController: IAuthController = new AuthController(authService);

router.post("/auth/register", authController.register.bind(authController))
router.post("/auth/login", authController.login.bind(authController))

export default router
