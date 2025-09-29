import { Request, Response } from "express";

export type Login = {
  email: string;
  password: string;
};

export interface IUser {
  id?: string;
  email?: string;
  password?: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserModel<T> {
  getUsers: () => void;
  getUser: (id: string) => void;
  createUser: (params: T) => void;
  updateUser: (id: string, params: T) => void;
  deleteUser: (id: string) => void;
}

export interface UserController {
  getUsers: (req: Request, res: Response) => void;
  getUser: (req: Request, res: Response) => void;
  getCurrentUser: (req: Request, res: Response) => void;
  createUser: (req: Request, res: Response) => void;
  updateUser: (req: Request, res: Response) => void;
  deleteUser: (req: Request, res: Response) => void;
}

export interface INote {
  id?: string;
  user_id?: string;
  title?: string;
  created_at?: string;
  updated_at?: string;
}

export interface NoteModel<T> {
  getNotes: () => void;
  getNoteByUserId: (id: string) => void;
  createNote: (params: T) => void;
  updateNote: (id: string, params: T) => void;
  deleteNote: (id: string) => void;
}

export interface NoteController {
  getNotes: (req: Request, res: Response) => void;
  getNoteByUserId: (req: Request, res: Response) => void;
  createNote: (req: Request, res: Response) => void;
  updateNote: (req: Request, res: Response) => void;
  deleteNote: (req: Request, res: Response) => void;
}
