import type { ClassRepository } from "../repositories";

export class ClassService {
    private repository;
    
    constructor(repository: ClassRepository) {
        this.repository = repository;
    }

    async createClass(name:string, teacherID:string) {
        return await this.repository.createClass(name, teacherID);
    }

    async getClass(name:string, teacherID:string) {
        return await this.repository.getClass(name, teacherID);
    }

    async getClassDetails(classID:string) {
        return await this.repository.getClassDetails(classID);
    }

    async getAttendedClasses(ID:string) {
        return await this.repository.getAttendedClasses(ID);
    }

    async getPendingClasses(ID:string) {
        return await this.repository.getPendingClasses(ID);
    }

    async getTeachedClasses(ID:string) {
        return await this.repository.getTeachedClasses(ID);
    }
}