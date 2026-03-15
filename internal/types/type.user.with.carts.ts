import { Prisma } from "../../src/prisma/client.js";

export type TypeUserWithCarts = Prisma.UserGetPayload<{
  include: { carts: true }
}>;
