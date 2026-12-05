export default interface Toast{
    message: string;
    detail: string;
    type: "succes" | "error" | "info";
}