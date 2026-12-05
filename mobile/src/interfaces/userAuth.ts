export default interface UserAuth {
    session: string | null;
    username: string | null;
    theme: "light" | "dark";
}