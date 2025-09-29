import { Request, Response } from "express";
import bcrypt from "bcrypt";

import ModelUsers from "../models/users.sequelize";
import AuthController from "../controllers/auth.controller";
import { IUser, UserController } from "../interfaces/interface";

class ControllerUsers implements UserController {
  constructor() {}

  async getUsers(req: Request, res: Response) {
    try {
      const users = (await ModelUsers.getUsers()) as IUser[];

      if (users.length === 0) {
        res.status(404).json({
          message: "Data Not Found!",
        });
      } else {
        res.status(200).json({
          message: "Success Get Data!",
          data: users,
        });
      }
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async getUser(req: Request, res: Response) {
    const id = req.params.id;
    try {
      const user = (await ModelUsers.getUser(id)) as IUser[];

      if (user.length === 0) {
        res.status(404).json({
          message: "Data Not Found!",
        });
      } else {
        res.status(200).json({
          message: "Success Get Data!",
          data: user,
        });
      }
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async getCurrentUser(req: Request, res: Response) {
    try {
      const headers = req.headers;
      const token = headers.authorization as string;
      const decoded = (await AuthController.verifyToken(token)) as IUser;

      res.status(200).json({
        data: decoded,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async createUser(req: Request, res: Response) {
    try {
      const password: string = await bcrypt.hash(req.body.password, 10);
      const params: IUser = {
        email: req.body.email,
        password: password,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const user = (await ModelUsers.createUser(params)) as IUser;
      res.status(200).json({
        message: "Success Create Data!",
        data: user,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async updateUser(req: Request, res: Response) {
    const id = req.params.id;
    const password: string = await bcrypt.hash(req.body.password, 10);
    const params: IUser = {
      email: req.body.email,
      password: password,
      updated_at: new Date().toISOString(),
    };
    try {
      const user = (await ModelUsers.updateUser(id, params)) as IUser;
      res.status(200).json({
        message: "Success Update Data!",
        data: user,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async deleteUser(req: Request, res: Response) {
    const id = req.params.id;
    try {
      const user = (await ModelUsers.deleteUser(id).then((data) => {
        if (data === 1) {
          res.status(200).json({
            message: "Success Delete Data!",
          });
        } else {
          res.status(404).json({
            message: "Data Not Found!",
          });
        }
      })) as IUser;
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }
}

export default new ControllerUsers();
