import { CartService } from "../../../internal/service/cart.service.js";
import { router } from "../../../internal/adapter/router/router.js";
import { CartController } from "../cart.controller.js";
import { CartRepo } from "../../../internal/repo/cart.repo.js";
import { prisma } from "../../../internal/adapter/prisma/prisma.js";

const cartRepo = new CartRepo(prisma)
const cartService = new CartService(cartRepo)
const cartController = new CartController(cartService)

router.post("/", cartController.add.bind(cartController))
router.get("/:id", cartController.get.bind(cartController))
router.put("/update", cartController.update.bind(cartController))
router.delete("/:id", cartController.delete.bind(cartController))

export default router