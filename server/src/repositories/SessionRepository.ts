export class SessionRepository {
    private model;
    
    constructor (model:any) {
        this.model = model;
    }

    async createSession(sessionID:string, maxage:number, user:any) {
        try {
            return await this.model.create({
                expires_in : maxage,
                session : sessionID
            });
        } catch (error) {
            console.error(error);
        }
    }
}