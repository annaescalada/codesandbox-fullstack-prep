import User from "../models/User";
import { CreateUserDto, LoginUserDto } from "../types/user.types";
import { sign } from "jsonwebtoken";
import { ConflictError, NotFoundError, ValidationError } from "../utils/errors";

export class UserService {
  async createUser(userData: CreateUserDto) {
    const user = await User.exists({ email: userData.email });

    if (user) {
      throw new ConflictError("User already exists");
    }

    const newUser = new User(userData);
    await newUser.save();

    const token = sign({ id: newUser._id }, process.env.JWT_SECRET as string, {
      expiresIn: "1d",
    });

    return {
      user: newUser,
      token,
    };
  }

  async loginUser(credentials: LoginUserDto) {
    const { email, password } = credentials;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new ValidationError("Invalid email or password");
    }

    const isValidPassword = await user.comparePassword(password);

    if (!isValidPassword) {
      throw new ValidationError("Invalid email or password");
    }

    const token = sign({ _id: user.id }, process.env.JWT_SECRET as string, {
      expiresIn: "1d",
    });

    return {
      user,
      token,
    };
  }

  async getUserById(userId: string) {
    const user = await User.findById(userId).select("-password");

    if (!user) {
      throw new NotFoundError("User not found");
    }

    return user;
  }

  async getAllUsers(page: number, limit: number) {
    const users = await User.find()
      .skip((page - 1) * limit)
      .limit(limit);

    const totalUsers = await User.countDocuments();

    return {
      users,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: page,
    };
  }
}
