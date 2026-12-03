export default class UserRepository {
    private model;

    constructor(model:any) {
        this.model = model
    }

    async getUser(identifier:string, isEmail:boolean){
        try {
            if (isEmail) {
                return await this.model.findOne({ 
                    where : {
                        email : identifier
                    }
                });
            }
            else {
                return await this.model.findOne({
                    where : {
                        username : identifier
                    }
                });
            }
        } catch (error) {
            console.error(error);
        }
    }

    async addSession(sessionID:string, userID:string) {
        try {
            return await this.model.update({ sessionID }, {
                where : {
                    ID : userID
                }
            });
        } catch (error) {
            console.error(error);
        }
    }

    async createUser(username:string, email:string, password:string, role:string) {
        try {
            return await this.model.create({ 
                username, 
                email,
                password, 
                role 
            });
        } catch (error) {
            console.error(error);
        }
    }

    async getUserFromID(id:string){
        try {
            return await this.model.findOne({
                where : {
                    ID : id
                }
            });
        } catch (error) {
            console.error(error);
        }
    }
}