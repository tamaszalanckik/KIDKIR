import { DBError } from "../errors";

export class InvitationRepository {
    private model;

    constructor(model: any) {
        this.model = model;
    }

    async createInvitation(classID:string, studentID:string) {
        try {
            return await this.model.create({
                userID : studentID,
                classID,
            });
        } catch (error) {
            throw new DBError(error as Error);
        }
    }
}