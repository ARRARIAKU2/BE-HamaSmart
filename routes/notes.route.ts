import { Router } from "express";

import ControllerNotes from "../controllers/notes.controller";

class ApiNotes {
  private router: Router;
  constructor() {
    this.router = Router();
  }

  routes() {
    this.router.get("/", ControllerNotes.getNotes);
    this.router.get("/:id", ControllerNotes.getNoteByUserId);
    this.router.post("/", ControllerNotes.createNote);
    this.router.put("/:id", ControllerNotes.updateNote);
    this.router.delete("/:id", ControllerNotes.deleteNote);

    return this.router;
  }
}

export default new ApiNotes();
