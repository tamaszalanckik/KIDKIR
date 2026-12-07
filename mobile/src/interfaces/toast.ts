export default interface Toast{
    message: string;
    detail: string;
    type: "success" | "error" | "info";
}