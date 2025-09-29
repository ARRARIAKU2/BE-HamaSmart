import { Request, Response } from "express";
import bcrypt from "bcrypt";
import Jwt from "jsonwebtoken";

import ModelAuth from "../models/auth.sequelize";
import { Login, IUser } from "../interfaces/interface";

const JWT_KEY = "hehe";

class ControllerAuth {
  constructor() {}

  async getLogin(req: Request, res: Response) {
    const params: Login = {
      email: req.body.email,
      password: req.body.password,
    };

    try {
      const response = (await ModelAuth.getLogin(params)) as any;

      if (!response) {
        return res.status(400).json({
          message: "User not found",
          succes: false,
        });
      }

      // const validatePassword = bcrypt.compareSync(
      //   params.password,
      //   response.password
      // );

      // console.log(validatePassword);

      if (params.password !== response.password) {
        return res.status(400).json({
          message: "Password not match",
          succes: false,
        });
      }

      const user: IUser = {
        id: response.id,
        email: response.email,
      };

      const token = Jwt.sign(user, JWT_KEY);

      res.status(200).json({
        token: token,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async verifyToken(token: string) {
    try {
      const decoded = Jwt.verify(token, JWT_KEY);
      return decoded;
    } catch (error) {
      return error;
    }
  }
}

export default new ControllerAuth();
