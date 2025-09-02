import { Request, Response, NextFunction } from "express";
import { verify } from 'jsonwebtoken';
import User from "../models/User";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      res.status(401).json({ 
        success: false, 
        message: "Authentication token missing" 
      });
      return;
    }

    if (!process.env.JWT_SECRET) {
      res.status(500).json({ 
        success: false, 
        message: "Server configuration error" 
      });
      return;
    }

    const decoded = verify(token, process.env.JWT_SECRET) as { id: string };
    const user = await User.findById(decoded.id);

    if (!user) {
      res.status(401).json({ 
        success: false, 
        message: "User not found" 
      });
      return;
    }

    // Attach clean user data to request
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(401).json({ 
      success: false, 
      message: "Invalid token" 
    });
  }
};
