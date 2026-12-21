import type { InvitationRepository } from "../repositories";

export class InvitationService {
    private repository;
        
    constructor(repository: InvitationRepository) {
        this.repository = repository;
    }

    async createInvitation(classID:string, studentID:string) {
        return await this.repository.createInvitation(classID, studentID);
    }

    async acceptInvitation(classID:string, studentID:string) {
        return await this.repository.acceptInvitation(classID, studentID);
    }

    async declineInvitation(classID:string, studentID:string) {
        return await this.repository.declineInvitation(classID, studentID);
    }
}