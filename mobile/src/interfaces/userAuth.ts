export default interface UserAuth {
    session: string | null;
    username: string | null;
    role: "student" | "teacher" | null;
    theme: "light" | "dark";
}