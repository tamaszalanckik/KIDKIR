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
}