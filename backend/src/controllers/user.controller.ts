import { Request, Response, NextFunction } from "express";
import { UserService } from "../services/user.service";
import { CreateUserDto, LoginUserDto } from "../types/user.types";

export class UserController {
  private readonly userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  register = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> => {
    try {
      if (!req.body.email || !req.body.password) {
        return res
          .status(400)
          .json({ success: false, message: "Missing fields" });
      }

      const userData: CreateUserDto = req.body;

      const result = await this.userService.createUser(userData);

      return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: {
          user: result.user,
          token: result.token,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> => {
    try {
      const credentials: LoginUserDto = req.body;

      const result = await this.userService.loginUser(credentials);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          user: result.user,
          token: result.token,
        },
      });
    } catch (error) {
      next(error);
    }
  };

  // Get user profile (protected route)
  getProfile = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> => {
    try {
      const userId = req.user?.id;
      
      if (!userId) {
        return res.status(500).json({
          success: false,
          message: 'Authentication middleware error'
        });
      }

      const user = await this.userService.getUserById(userId);

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  };

  getAllUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      if (page < 1 || limit < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid pagination parameters",
          details: "Page and limit must be positive numbers",
        });
      }

      const result = await this.userService.getAllUsers(page, limit);

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
