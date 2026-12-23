export default interface RegistUserData{
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default interface LoginUserData{
    identifier: string;
    password: string;
}