import { Request, Response } from "express";

import ModelNotes from "../models/notes.sequelize";
import { INote, NoteController } from "../interfaces/interface";

class ControllerNotes implements NoteController {
  constructor() {}

  async getNotes(req: Request, res: Response) {
    try {
      const notes = (await ModelNotes.getNotes()) as INote[];

      if (notes.length === 0) {
        res.status(404).json({
          message: "Data Not Found!",
        });
      } else {
        res.status(200).json({
          message: "Success Get Data!",
          data: notes,
        });
      }
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async getNoteByUserId(req: Request, res: Response) {
    const id = req.params.id;
    try {
      const notes = (await ModelNotes.getNoteByUserId(id)) as INote[];

      if (notes.length === 0) {
        res.status(404).json({
          message: "Data Not Found!",
        });
      } else {
        res.status(200).json({
          message: "Success Get Data!",
          data: notes,
        });
      }
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async createNote(req: Request, res: Response) {
    const params: INote = {
      title: req.body.title,
      user_id: req.body.user_id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    try {
      const note = (await ModelNotes.createNote(params)) as INote;
      console.log(note);
      res.status(200).json({
        message: "Success Create Data!",
        data: note,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async updateNote(req: Request, res: Response) {
    const id = req.params.id;
    const params: INote = req.body;
    try {
      const note = (await ModelNotes.updateNote(id, params)) as INote;
      res.status(200).json({
        message: "Success Update Data!",
        data: note,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }

  async deleteNote(req: Request, res: Response) {
    const id = req.params.id;
    try {
      const note = (await ModelNotes.deleteNote(id)) as INote;
      res.status(200).json({
        message: "Success Delete Data!",
        data: note,
      });
    } catch (error) {
      res.status(500).json({
        message: (error as Error).message,
      });
    }
  }
}

export default new ControllerNotes();
