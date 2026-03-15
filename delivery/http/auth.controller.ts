import { logger } from "../../internal/adapter/logger/logger.js";
import { Request, Response } from "express";
import { AuthLoginSchema, AuthRegisterSchema } from "../../internal/validation/validation.js";
import { IAuthController } from "./interfaces/auth.controller.interface.js";
import { IAuthService } from "../../internal/interfaces/auth.service.interface.js";
import { generateTokens } from "../../pkg/jwt.js";

export class AuthController implements IAuthController {
  constructor(private readonly authService: IAuthService) {}

  async register(req: Request, res: Response): Promise<Response | any> {
    const result = AuthRegisterSchema.safeParse(req.body);

    if (!result.success) {
      logger.error(`[AuthController] Registration Validation error: ${JSON.stringify(result.error)}`);
      return res.status(400).json({ message: "Неверные данные" });
    }

    const { user } = await this.authService.register(result.data);

    const { accessToken, refreshToken } = await generateTokens(user.id);

    res.cookie("access_token", accessToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: false, 
      maxAge: 15 * 60 * 1000 
    });

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.json({
      message: "Вы успешно зарегистрировались",
      user
    });
  }

  async login(req: Request, res: Response): Promise<Response | any> {
    const result = AuthLoginSchema.safeParse(req.body);

    if (!result.success) {
      logger.error(`[AuthController] Login Validation error: ${JSON.stringify(result.error)}`);
      return res.status(400).json({ message: "Неверные данные" });
    }

    const user = await this.authService.login(result.data);

    if (typeof user?.user.id !== "string") {
      logger.error("userId is not of type string");
      return res.status(500).json({ message: "internal server error" });
    }

    const { accessToken, refreshToken } = await generateTokens(user.user.id);

    res.cookie("access_token", accessToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
      maxAge: 15 * 60 * 1000
    });

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.json({
      message: "Вы успешно вошли в систему",
      user
    });
  }
}