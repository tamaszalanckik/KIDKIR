import type { ClassRepository } from "../repositories/ClassRepository";

export class ClassService {
    private repository;
    
    constructor(repository: ClassRepository) {
        this.repository = repository;
    }

    async createClass(name:string, teacherID:string) {
        return await this.repository.createClass(name, teacherID);
    }
}