import { DBError } from "../errors";

export class ClassRepository {
    private model;

    constructor(model: any) {
        this.model = model;
    }

    async createClass(name:string, teacherID:string) {
        try {
            return this.model.create({
                name,
                teacherID,
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }
}