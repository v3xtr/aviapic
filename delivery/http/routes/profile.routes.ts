import { router } from "../../../internal/adapter/router/router.js";
import { ProfileController } from "../profile.controller.js";
import { BrokerConnection } from "../../../internal/adapter/rabbit/rabbit.js";
import { ProfileService } from '../../../internal/service/profile.service.js'
import { UserRepo } from "../../../internal/repo/user.repo.js";
import { IUserRepo } from "../../../internal/interfaces/repo/user.repo.interface.js";
import { prisma } from "../../../internal/adapter/prisma/prisma.js";
import { IProfileController } from "../../../delivery/interfaces/profile.controller.interface.js";
import { IProfileService } from "../../../internal/interfaces/services/profile.service.interface.js";
import { ProfileEvents } from "../../../internal/service/profile.events.js";
// import { authMiddleware } from "profile-service/internal/middlewares/auth.middleware.js";

const broker = new BrokerConnection()
const channel = await broker.connect()

const profileEvents = new ProfileEvents(channel)

const userRepo: IUserRepo = new UserRepo(prisma)
const profileService: IProfileService = new ProfileService(userRepo, profileEvents)
const profileController: IProfileController = new ProfileController(profileService)

// Profile routes
router.get("/profile/:id", profileController.get.bind(profileController))
router.patch("/profile/email", profileController.changeEmail.bind(profileController))
router.patch("/profile/phone", profileController.changePhone.bind(profileController))
router.patch("/profile/password", profileController.changePassword.bind(profileController))

// Если хочешь с authMiddleware (закомментировано)
// router.get("/profile", authMiddleware, profileController.get.bind(profileController))
// router.patch("/profile/email", authMiddleware, profileController.changeEmail.bind(profileController))
// router.patch("/profile/phone", authMiddleware, profileController.changePhone.bind(profileController))
// router.patch("/profile/password", authMiddleware, profileController.changePassword.bind(profileController))

export default router
