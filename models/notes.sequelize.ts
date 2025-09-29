import { DataTypes } from "sequelize";
import sequelize from "../database/sequelize/sequelize";
import { INote, NoteModel } from "../interfaces/interface";

class Notes implements NoteModel<INote> {
  private notes;
  constructor() {
    this.notes = sequelize.define(
      "notes",
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        user_id: {
          type: DataTypes.STRING,
        },
        title: {
          type: DataTypes.STRING,
        },
        created_at: {
          type: DataTypes.DATE,
        },
        updated_at: {
          type: DataTypes.DATE,
        },
      },
      {
        tableName: "notes", // Explicitly define the table name
        timestamps: false,
        underscored: true,
      }
    );
  }

  async getNotes() {
    try {
      const data = await this.notes.findAll();
      return data;
    } catch (error) {
      return error;
    }
  }

  async getNoteByUserId(id: string) {
    try {
      const data = await this.notes.findAll({ where: { user_id: id } });
      return data;
    } catch (error) {
      return error;
    }
  }

  async createNote(data: any) {
    try {
      const result = await this.notes.create(data);
      return { result, data };
    } catch (error) {
      return error;
    }
  }

  async updateNote(id: string, data: any) {
    try {
      const result = await this.notes.update(data, { where: { id: id } });
      return result;
    } catch (error) {
      return error;
    }
  }

  async deleteNote(id: string) {
    try {
      const result = await this.notes.destroy({ where: { id: id } });
      return result;
    } catch (error) {
      return error;
    }
  }
}

export default new Notes();
