import { Role } from "./enums/role"

export interface User {
    username : string
    email : string
    password : string
    confirmPassword : string
    role : Role
}
