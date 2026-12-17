import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Registration } from "./registration";

describe("Registration", () => {
    let component: Registration;
    let fixture: ComponentFixture<Registration>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Registration],
        }).compileComponents();

        fixture = TestBed.createComponent(Registration);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });

    it("should pass validation", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example01",
            email: "example@gmail.com",
            password: "Password123!",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.username.errors).toBeNull();
        expect(form.controls.email.errors).toBeNull();
        expect(form.controls.password.errors).toBeNull();
        expect(form.controls.confirmpassword.errors).toBeNull();
        expect(form.controls.role.errors).toBeNull();
    });

    it("should pass validation", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "1example",
            email: "example@cloud.com",
            password: "Pasadwdasword123!",
            confirmpassword: "Pasadwdasword123!",
            role: "teacher"
        });

        expect(form.controls.username.errors).toBeNull();
        expect(form.controls.email.errors).toBeNull();
        expect(form.controls.password.errors).toBeNull();
        expect(form.controls.confirmpassword.errors).toBeNull();
        expect(form.controls.role.errors).toBeNull();
    });

    it("should pass validation", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "examplee",
            email: "example@gmail.hu",
            password: "Password123!",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.username.errors).toBeNull();
        expect(form.controls.email.errors).toBeNull();
        expect(form.controls.password.errors).toBeNull();
        expect(form.controls.confirmpassword.errors).toBeNull();
        expect(form.controls.role.errors).toBeNull();
    });

    it("should fail validation, bc password", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example",
            email: "example@gmail.hu",
            password: "Password",
            confirmpassword: "Password",
            role: "student"
        });

        expect(form.controls.password.errors).not.toBeNull();
    });

    it("should fail validation, bc password", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example",
            email: "example@gmail.hu",
            password: "password",
            confirmpassword: "password",
            role: "student"
        });

        expect(form.controls.password.errors).not.toBeNull();
    });

    it("should fail validation, bc password", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example",
            email: "example@gmail.hu",
            password: "paword",
            confirmpassword: "paword",
            role: "student"
        });

        expect(form.controls.password.errors).not.toBeNull();
    });

    it("should fail validation, bc password", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example",
            email: "example@gmail.hu",
            password: "Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!",
            confirmpassword: "Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!",
            role: "student"
        });

        expect(form.controls.password.errors).not.toBeNull();
    });

    it("should fail validation, bc username", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example",
            email: "example@gmail.hu",
            password: "Password123!",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.username.errors).not.toBeNull();
    });

    it("should fail validation, bc username", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "exampl",
            email: "example@gmail.hu",
            password: "Password123!",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.username.errors).not.toBeNull();
    });

    it("should fail validation, bc email", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "exampleexampleexample",
            email: "example@gmail.hu",
            password: "Password123!",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.username.errors).not.toBeNull();
    });

    it("should fail validation, bc email", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example01",
            email: "example.com",
            password: "Password123!",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.email.errors).not.toBeNull();
    });

    it("should fail validation, bc password confirmation", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example01",
            email: "example.com",
            password: "Password123!",
            confirmpassword: "Password",
            role: "student"
        });

        expect(form.controls.confirmpassword.errors).not.toBeNull();
    });

    it("should fail validation, bc password confirmation", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example01",
            email: "example.com",
            password: "Password123!",
            confirmpassword: "Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!Password123!",
            role: "student"
        });

        expect(form.controls.confirmpassword.errors).not.toBeNull();
    });

    it("should fail validation, bc nothing is provided", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "",
            email: "",
            password: "",
            confirmpassword: "",
            role: ""
        });

        expect(form.controls.username.errors).not.toBeNull();
        expect(form.controls.email.errors).not.toBeNull();
        expect(form.controls.password.errors).not.toBeNull();
        expect(form.controls.confirmpassword.errors).not.toBeNull();
        expect(form.controls.role.errors).not.toBeNull();
    });

    it("should fail validation, bc not everything provided", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example01",
            email: "",
            password: "Password123!",
            confirmpassword: "",
            role: ""
        });

        expect(form.controls.email.errors).not.toBeNull();
        expect(form.controls.confirmpassword.errors).not.toBeNull();
        expect(form.controls.role.errors).not.toBeNull();
    });

    it("should fail validation, bc not everything provided", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "",
            email: "example01@gmail.ru",
            password: "",
            confirmpassword: "Password123!",
            role: "student"
        });

        expect(form.controls.username.errors).not.toBeNull();
        expect(form.controls.password.errors).not.toBeNull();
    });

    it("should fail validation, bc password missmatch", () => {
        const form = (component as any).registrationForm;

        form.setValue({
            username: "example01",
            email: "example@gmail.hu",
            password: "Password123!",
            confirmpassword: "Password124!",
            role: "student"
        });
    });
});
